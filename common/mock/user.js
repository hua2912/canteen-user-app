// 测试账号数据（模拟后端返回的用户信息）
// 开发调试时，直接使用此账号模拟已登录状态
export default {
	// 测试账号 - 顾客
	testUser: {
		id: 'u_test_001',
		openid: 'oTest_abc123def456',
		nickname: '测试用户_小明',
		avatar: '/static/logo.jpg',
		phone: '13800138000',
		balance: 66.88,
		couponBalance: 15.00,
		points: 320,
		createTime: '2026-01-15 10:30'
	},

	// 测试收货地址
	testAddress: {
		name: '小明',
		phone: '13800138000',
		address: '北京市东城区王府井大街',
		house_number: '88号',
		gender: 1
	},

	// 快速设置测试账号（写入本地缓存）
	setTestAccount() {
		const userinfo = {
			id: 'u_test_001',
			nickname: '测试用户_小明',
			avatar: '/static/logo.jpg',
			phone: '13800138000',
			balance: 66.88,
			couponBalance: 15.00
		}
		uni.setStorageSync('userinfo', userinfo)
		uni.setStorageSync('token', 'mock_token_test_001')
		uni.setStorageSync('isLogin', true)
		return userinfo
	},

	// 获取当前登录用户
	getCurrentUser() {
		return uni.getStorageSync('userinfo') || null
	},

	// 判断是否已登录
	isLogin() {
		return !!uni.getStorageSync('isLogin')
	},

	// 退出登录
	logout() {
		uni.removeStorageSync('userinfo')
		uni.removeStorageSync('token')
		uni.removeStorageSync('isLogin')
	}
}
