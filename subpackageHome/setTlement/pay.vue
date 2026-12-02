<template>
	<view class="container">
		<view class="u-m-l-20 u-m-r-20 u-m-t-20">
			<u-alert-tips type="warning" description="如果觉得还不错的话，麻烦免费插件给个五星好评，您的鼓励是我更新的动力，感谢！"></u-alert-tips>
		</view>
		<view class="u-m-l-20 u-m-r-20 u-m-t-20">
			<u-alert-tips type="error" title="合作请备注" description="QQ：1234207170，WX：Kaiyuan_Q"></u-alert-tips>
		</view>

		<view class="bg-white pt-30 mb-20">
			<view class="d-flex align-items-center justify-content-between pl-30 pr-30">
				<view class="font-size-medium font-weight-bold">商品列表</view>
				<view class="order-type-tag">{{ orderTypeLabel }}</view>
			</view>
			<view v-for="(item,index) in cart" :key="index" class="container__shopbox">
				<view class="container__shopbox__left">
					<view>
						<u-image :src="item.image" border-radius="18" width="100" height="100"></u-image>
					</view>
					<view class="container__shopbox__left__info">
						<view>{{item.name}}</view>
						<view>{{item.materials_text}}</view>
						<view>x{{item.number}}</view>
					</view>
				</view>
				<view class="container__shopbox__right">
					<text>￥</text>
					<text>{{item.price}}</text>
				</view>
			</view>
			<list-cell arrow last>
				<view class="w-100 d-flex align-items-center justify-content-between overflow-hidden">
					<view class="flex-shrink-0">备注</view>
					<view>
						<u-input placeholder="请填写您的要求" disabled v-model="remark" @click="addRemark"
							input-align="right"></u-input>
					</view>
				</view>
			</list-cell>
			<list-cell last>
				<view class="w-100 d-flex justify-content-end align-items-center">
					<text class="font-size-sm">共{{ cartNum }}件商品，小计</text>
					<view class="price">
						<text>￥</text>
						<text>{{ cartAmount }}</text>
					</view>
				</view>
			</list-cell>
		</view>
		<list-cell last>
			<view class="w-100 d-flex align-items-center justify-content-between">
				<view>支付方式</view>
				<view class="d-flex align-items-center">
					<image src="/static/img/home/weixin-pay.png" class="wx-pay-icon">
					</image>
					<view>微信</view>
				</view>
			</view>
		</list-cell>
		<view class="footer">
			<view class="mr-30 total">
				<text>合计：</text>
				<text>￥</text>
				<text>{{ cartAmount }}</text>
			</view>
			<button type="primary">支付</button>
		</view>
	</view>
</template>

<script setup>
	import {
		computed,
		ref,
		watchEffect,
		getCurrentInstance,
		onUnmounted
	} from 'vue'
	import {
		useStore
	} from 'vuex'

	const store = useStore()

	const cart = ref([])

	const remark = computed(() => store.state.remark)

	const instance = getCurrentInstance()
	const {
		$api
	} = instance.appContext.config.globalProperties

	onUnmounted(() => {
		store.commit('SET_REMARK', '')
	})

	const orderTypeLabel = computed(() => {
		const labels = { takein: '堂食', takeaway: '打包带走' }
		return labels[store.state.orderType] || '堂食'
	})

	const cartNum = computed(() => {
		return cart.value.reduce((acc, cur) => acc + cur.number, 0)
	})

	const cartAmount = computed(() => {
		const originalTotal = cart.value.reduce((acc, cur) => acc + cur.number * cur.price, 0)
		const fixedTotal = Math.floor(originalTotal * 100) / 100
		return fixedTotal
	})

	watchEffect(() => {
		const cartKey = 'cart';
		const cartData = (uni.getStorageSync(cartKey) || []).map(item => ({
			...item,
			is_refund: 0
		}))
		cart.value = cartData
		uni.setStorageSync(cartKey, cartData)
	})

	const addRemark = () => {
		uni.navigateTo({
			url: `/subpackageHome/setTlement/remark`
		})
	}
</script>

<style lang="scss" scoped>
	@import '@/common/scss/home/pay.scss';
.order-type-tag {
		background-color: #0A3D28;
		color: white;
		padding: 6rpx 20rpx;
		border-radius: 50rpx;
		font-size: 22rpx;
	}
</style>
