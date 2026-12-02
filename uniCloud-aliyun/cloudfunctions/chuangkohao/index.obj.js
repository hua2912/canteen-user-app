const db = uniCloud.database();
const dbCmd = db.command;
// TODO: 部署前填写你自己的微信小程序 AppID / AppSecret，请勿把真实密钥提交到仓库
const APPID = '';
const SECRET = '';

module.exports = {
	_before: function () {

	},

	async createWindow(windowNo) {
		if (!windowNo) {
			return {
				errCode: 'PARAM_ERROR',
				errMsg: '窗口号不能为空'
			};
		}

		const exist = await db.collection('chuangkohao').where({
			windowNo: windowNo
		}).get();

		if (exist.data && exist.data.length > 0) {
			return {
				errCode: 'WINDOW_EXIST',
				errMsg: '该窗口号已存在'
			};
		}

		const accessToken = await this._getAccessToken();
		if (!accessToken) {
			return {
				errCode: 'GET_ACCESS_TOKEN_FAIL',
				errMsg: '获取 access_token 失败'
			};
		}

		const qrCodeBuffer = await this._getUnlimitedQRCode(accessToken, windowNo);
		if (!qrCodeBuffer) {
			return {
				errCode: 'GET_QRCODE_FAIL',
				errMsg: '生成小程序码失败'
			};
		}

		const uploadResult = await uniCloud.uploadFile({
			cloudPath: `window-qrcode/${windowNo}_${Date.now()}.jpg`,
			fileContent: qrCodeBuffer
		});

		const addResult = await db.collection('chuangkohao').add({
			windowNo: windowNo,
			qrCodeUrl: uploadResult.fileID
		});

		return {
			errCode: 0,
			errMsg: '创建成功',
			data: {
				_id: addResult.id,
				windowNo: windowNo,
				qrCodeUrl: uploadResult.fileID
			}
		};
	},

	async getWindowList() {
		const res = await db.collection('chuangkohao').orderBy('createTime', 'desc').get();
		return {
			errCode: 0,
			errMsg: '获取成功',
			data: res.data
		};
	},

	async deleteWindow(id) {
		if (!id) {
			return {
				errCode: 'PARAM_ERROR',
				errMsg: 'ID不能为空'
			};
		}
		await db.collection('chuangkohao').doc(id).remove();
		return {
			errCode: 0,
			errMsg: '删除成功'
		};
	},

	async _getAccessToken() {
		if (!APPID || !SECRET) {
			console.error('未配置 APPID / SECRET，请先在云函数中填写');
			return null;
		}
		try {
			const res = await uniCloud.httpclient.request(
				`https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${APPID}&secret=${SECRET}`,
				{
					dataType: 'json'
				}
			);

			if (res.data && res.data.access_token) {
				return res.data.access_token;
			} else {
				console.error('获取access_token失败', res.data);
				return null;
			}
		} catch (e) {
			console.error('获取access_token失败', e);
			return null;
		}
	},

	async _getUnlimitedQRCode(accessToken, scene) {
		try {
			const res = await uniCloud.httpclient.request(
				`https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=${accessToken}`,
				{
					method: 'POST',
					data: {
						scene: scene,
						page: 'pages/home/home',
						check_path: false,
						width: 430,
						is_hyaline: false
					},
					dataType: 'buffer'
				}
			);

			return res.data;
		} catch (e) {
			console.error('生成小程序码失败', e);
			return null;
		}
	}
}
