<template>
	<view class="wrap">
		<view class="wrap__tabs">
			<u-tabs :list="tabsList" :is-scroll="false" v-model="current" @change="change" active-color="#0A3D28"
				bar-width="100" duration="0" inactive-color="#9A9A9A"></u-tabs>
		</view>

		<view class="wrap__list-box">
			<view v-for="(item, index) in filteredOrders" :key="index" class="wrap__order-item" @click="orderDetail(item)">
				<view class="wrap__order-item__top">
					<view>七香嫂包子铺</view>
					<view :style="{ color: item.status == '2' ? '#999' : '#0A3D28' }">
						{{ statusText(item) }}
					</view>
				</view>
				<view class="wrap__order-item__shopinfo" v-for="(goods, gIdx) in item.commodity_list" :key="gIdx">
					<view class="wrap__order-item__shopinfo__left">
						<view class="wrap__order-item__shopinfo__left__image">
							<u-image :src="goods.image" width="160" height="120" border-radius="8"></u-image>
						</view>
						<view class="wrap__order-item__shopinfo__left__desc">
							<view class="wrap__order-item__shopinfo__left__desc__shopname">{{ goods.name }}</view>
							<view class="wrap__order-item__shopinfo__left__desc__price">
								<text>¥</text>
								<text>{{ goods.price }}</text>
							</view>
						</view>
					</view>
					<view class="wrap__order-item__shopinfo__right">x{{ goods.number }}</view>
				</view>
				<view class="wrap__order-item__prices">
					共{{ item.shop_num }}件商品，合计：
					<text>¥</text>
					<text>{{ item.price }}</text>
				</view>
			</view>

			<view v-if="!filteredOrders.length" class="wrap__empty">
				<u-empty text="暂无相关订单" mode="order"></u-empty>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				current: 0,
				tabsList: [
					{ name: '全部' },
					{ name: '待付款' },
					{ name: '进行中' },
					{ name: '已完成' },
					{ name: '已退款' }
				],
				orders: [
					{
						id: 1,
						status: '0',
						commodity_list: [{
							name: '招牌酱肉包',
							price: 5.99,
							number: 1,
							image: '/static/img/menu/menu-1.jpg',
							is_single: false,
							materials_text: ''
						}],
						shop_num: 1,
						price: 5.99
					},
					{
						id: 2,
						status: '1',
						commodity_list: [{
							name: '火腿包',
							price: 3.99,
							number: 1,
							image: '/static/img/menu/menu-2.jpg',
							is_single: false,
							materials_text: ''
						}, {
							name: '招牌酱肉包',
							price: 5.99,
							number: 1,
							image: '/static/img/menu/menu-1.jpg',
							is_single: false,
							materials_text: ''
						}],
						shop_num: 2,
						price: 9.98
					},
					{
						id: 3,
						status: '1',
						commodity_list: [{
							name: '透汁鲜肉+透汁牛肉+小米粥+小菜',
							price: 16.66,
							number: 1,
							image: '/static/img/menu/menu-4.jpg',
							is_single: false,
							materials_text: ''
						}],
						shop_num: 1,
						price: 16.66
					},
					{
						id: 4,
						status: '2',
						commodity_list: [{
							name: '酸菜油滋啦包',
							price: 4.59,
							number: 1,
							image: '/static/img/menu/menu-3.jpg',
							is_single: false,
							materials_text: ''
						}],
						shop_num: 1,
						price: 4.59
					},
					{
						id: 5,
						status: '2',
						commodity_list: [{
							name: '黑胡椒烤肠',
							price: 4.88,
							number: 2,
							image: '/static/img/menu/menu-17.jpg',
							is_single: false,
							materials_text: ''
						}],
						shop_num: 2,
						price: 9.76
					}
				]
			}
		},
		computed: {
			filteredOrders() {
				if (this.current === 0) return this.orders
				if (this.current === 1) return this.orders.filter(o => o.status === '0')
				if (this.current === 2) return this.orders.filter(o => o.status === '1')
				if (this.current === 3) return this.orders.filter(o => o.status === '1')
				if (this.current === 4) return this.orders.filter(o => o.status === '2')
				return this.orders
			}
		},
		onLoad(options) {
			if (options.status) {
				this.current = parseInt(options.status)
			}
		},
		methods: {
			change(index) {
				this.current = index
			},
			statusText(item) {
				if (item.status === '0') return '待付款'
				if (item.status === '1') return '进行中'
				if (item.status === '2') return '已退款'
				return '未知'
			},
			orderDetail(item) {
				uni.navigateTo({
					url: `/subpackageOrder/order/order-detail?type=takein&id=${item.id}`
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.wrap {
		min-height: 100vh;
		background-color: #F8F8F8;

		&__tabs {
			background-color: #fff;
		}

		&__list-box {
			padding: 20rpx;
		}

		&__order-item {
			background-color: #fff;
			border-radius: 18rpx;
			padding: 20rpx;
			margin-bottom: 20rpx;

			&__top {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding-bottom: 20rpx;
				border-bottom: 1rpx solid #f0f0f0;

				view:nth-child(1) {
					font-size: 28rpx;
					font-weight: bold;
					color: #333;
				}

				view:nth-child(2) {
					font-size: 24rpx;
				}
			}

			&__shopinfo {
				display: flex;
				justify-content: space-between;
				align-items: flex-end;
				margin: 20rpx 0;

				&__left {
					display: flex;

					&__image {
						margin-right: 20rpx;
					}

					&__desc {
						display: flex;
						flex-direction: column;
						justify-content: space-between;

						&__shopname {
							font-weight: bold;
							color: #333;
							font-size: 26rpx;
						}

						&__price {
							display: flex;
							align-items: baseline;
							font-weight: bold;
							color: #333;

							text:nth-child(1) {
								font-size: 18rpx;
								margin-right: 5rpx;
							}

							text:nth-child(2) {
								font-size: 28rpx;
							}
						}
					}
				}

				&__right {
					font-size: 24rpx;
					color: #999;
				}
			}

			&__prices {
				display: flex;
				justify-content: flex-end;
				font-size: 24rpx;
				color: #333;
				align-items: baseline;
				padding-top: 20rpx;
				border-top: 1rpx solid #f0f0f0;

				text {
					color: #FF362D;
					font-weight: bold;
				}

				text:nth-child(1) {
					font-size: 18rpx;
					margin-right: 5rpx;
				}

				text:nth-child(2) {
					font-size: 28rpx;
				}
			}
		}

		&__empty {
			padding-top: 200rpx;
		}
	}
</style>
