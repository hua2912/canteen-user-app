<template>
	<view class="wrap">

		<view v-if="swiperList.length">
			<u-swiper :list="swiperList" height="600" border-radius="0" mode="none"></u-swiper>
		</view>

		<view class="wrap__userinfo" @click="handleLogin">
			<view class="wrap__userinfo__left">
				<view>
					<u-image :src="userinfo.avatar || '/static/logo.jpg'" width="60" height="60" border-radius="50%" lazy-load></u-image>
				</view>
				<view class="wrap__userinfo__left__nickname">
					{{ isLogin ? userinfo.nickname : '尊敬的用户' }}
				</view>
			</view>
			<view class="wrap__userinfo__right">
				<view>{{ isLogin ? '已登录' : '注册/登录' }}</view>
			</view>
		</view>

		<view class="wrap__menu">
			<view class="wrap__menu__box" @click="handlePointSingle('takein')">
				<view>
					<u-image src="/static/img/home/icon-1.jpg" width="180" height="180" lazy-load></u-image>
				</view>
				<view class="wrap__menu__box__name">门店堂食</view>
				<view class="wrap__menu__box__desc">提前点免排队</view>
			</view>

			<view class="wrap__menu__group"></view>

			<view class="wrap__menu__box" @click="handlePointSingle('takeaway')">
				<view>
					<u-image src="/static/img/home/icon-2.jpg" width="180" height="180" lazy-load></u-image>
				</view>
				<view class="wrap__menu__box__name">打包带走</view>
				<view class="wrap__menu__box__desc">即买即走更便捷</view>
			</view>
		</view>
	</view>
</template>

<script>
	import mockUser from '@/common/mock/user.js'

	export default {
		data() {
			return {
				userinfo: {},
				isLogin: false,
				swiperList: [{
					image: '/static/img/home/banner.jpg'
				}],
				windowNo: ''
			}
		},
		onLoad(options) {
			// 自动设置测试账号（开发调试用，上线前删除此行）
			if (!mockUser.isLogin()) {
				mockUser.setTestAccount()
			}

			if (options.scene) {
				const scene = decodeURIComponent(options.scene)
				this.windowNo = scene
				this.$store.commit('SET_WINDOW_NO', scene)
			}
		},
		onShow() {
			// 读取登录态
			this.userinfo = mockUser.getCurrentUser() || {}
			this.isLogin = mockUser.isLogin()

			const options = this.$scope ? this.$scope.options : {}
			if (options.scene) {
				const scene = decodeURIComponent(options.scene)
				this.windowNo = scene
				this.$store.commit('SET_WINDOW_NO', scene)
			}
		},
		methods: {
			handleLogin() {
				if (this.isLogin) {
					// 已登录，跳转个人中心
					uni.switchTab({ url: '/pages/my/my' })
				} else {
					uni.navigateTo({ url: '/pages/login/login' })
				}
			},
			handlePointSingle(orderType) {
				this.$store.commit('SET_ORDER_TYPE', orderType)
				uni.navigateTo({
					url: '/subpackageHome/pointSingle/point-single'
				})
			}
		}
	}
</script>

<style lang="scss">
	@import '@/common/scss/home/home.scss';
</style>