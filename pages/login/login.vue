<template>
	<view class="wrap">
		<view class="wrap__image">
			<u-image src="/static/logo.jpg" width="150" height="150" border-radius="500"></u-image>
		</view>
		<view class="wrap__title">成为会员，立享更多优惠福利</view>
		<view class="wrap__desc">授权绑定账号 为您提供更好的服务</view>
		<view class="wrap__btn" @click="signup">一键登录</view>
	</view>
</template>

<script>
	import mockUser from '@/common/mock/user.js'

	export default {
		data() {
			return {
				loading: false
			}
		},
		methods: {
			signup() {
				if (this.loading) return
				this.loading = true

				// #ifdef MP-WEIXIN
				uni.login({
					provider: 'weixin',
					success: (loginRes) => {
						uni.getUserInfo({
							success: (infoRes) => {
								this.loading = false
								const wxUser = infoRes.userInfo
								uni.setStorageSync('userinfo', {
									id: 'u_wx_' + Date.now(),
									nickname: wxUser.nickName,
									avatar: wxUser.avatarUrl,
									phone: '',
									balance: 0,
									couponBalance: 0
								})
								uni.setStorageSync('isLogin', true)
								uni.showToast({ title: '登录成功', icon: 'success' })
								setTimeout(() => { uni.navigateBack() }, 1000)
							},
							fail: () => {
								this.loading = false
								uni.showToast({ title: '授权已取消', icon: 'none' })
							}
						})
					},
					fail: () => {
						this.loading = false
						uni.showToast({ title: '登录失败，请重试', icon: 'none' })
					}
				})
				// #endif

				// #ifndef MP-WEIXIN
				// 非微信端：使用测试账号快速登录
				const user = mockUser.setTestAccount()
				this.loading = false
				uni.showToast({ title: '已登录：' + user.nickname, icon: 'success' })
				setTimeout(() => { uni.navigateBack() }, 1000)
				// #endif
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/common/scss/login/login.scss';
</style>
