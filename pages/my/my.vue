<template>
	<view class="wrap">
		<!-- 自定义导航栏 -->
		<u-navbar :background="background" :border-bottom="false" :is-back="false"></u-navbar>

		<!-- 用户信息 -->
		<view class="wrap__userinfo">
			<view class="wrap__userinfo__login" @click="handleUserInfo">
				<view>尊敬的顾客，</view>
				<view>{{ userinfo.nickname || 'QXS_4vjsk4f' }}</view>
			</view>

			<view @click="handleUserInfo">
				<u-avatar :src="userinfo.avatar || '/static/logo.jpg'" size="77"></u-avatar>
			</view>
		</view>

		<view class="wrap__myasset">
			<view class="wrap__myasset__points" @click="handleMyBalance">
				<view>余额</view>
				<view>
					<text>{{ userinfo.balance || '0' }}</text>
					<text>元</text>
				</view>
			</view>
			<view class="wrap__myasset__group"></view>
			<view class="wrap__myasset__coupon" @click="handleMyCoupon">
				<view>优惠券</view>
				<view>
					<text>{{ userinfo.couponBalance || '0' }}</text>
					<text>元</text>
				</view>
			</view>
		</view>

		<view class="wrap__cell">
			<u-cell-group :border="false">
				<u-cell-item title="我的订单" hover-class="none" :title-style="titleStyle" :border-bottom="false"
					@click="handleMyOrder(0)">
				</u-cell-item>
			</u-cell-group>
		</view>

		<view class="wrap__cell">
			<u-cell-group :border="false">
				<u-cell-item title="问题反馈" hover-class="none" :title-style="titleStyle" :border-bottom="false">
				</u-cell-item>
			</u-cell-group>
		</view>
	</view>
</template>

<script>
	import mockUser from '@/common/mock/user.js'

	export default {
		data() {
			return {
				userinfo: {},
				background: {
					backgroundColor: '#F5F5F5'
				},
				titleStyle: {
					fontSize: '29rpx',
					color: '#333333'
				}
			}
		},
		onShow() {
			this.userinfo = mockUser.getCurrentUser() || {}
		},
		methods: {
			handleUserInfo() {
				uni.navigateTo({
					url: '/subpackageMy/infoSet/set'
				})
			},

			handleMyBalance() {
				uni.navigateTo({
					url: '/subpackageMy/myBalance/balance-topup'
				})
			},

			handleMyCoupon() {
				uni.navigateTo({
					url: '/subpackageMy/myCoupon/coupon-topup'
				})
			},

			handleMyOrder(status) {
				uni.navigateTo({
					url: '/subpackageMy/myOrder/my-order?status=' + status
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/common/scss/my/my.scss';
</style>
