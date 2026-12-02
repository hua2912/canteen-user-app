<template>
	<view class="wrap">
		<view class="header">
			<view class="title">请选择餐厅</view>
			<view class="subtitle">当前选择：{{ orderTypeText }}</view>
		</view>
		
		<view class="restaurant-list">
			<view 
				class="restaurant-item" 
				v-for="(restaurant, index) in restaurantList" 
				:key="index"
				@click="selectRestaurant(restaurant)"
			>
				<view class="restaurant-icon">
					<u-image :src="restaurant.icon" width="100" height="100" border-radius="12"></u-image>
				</view>
				<view class="restaurant-info">
					<view class="restaurant-name">{{ restaurant.name }}</view>
					<view class="restaurant-desc">{{ restaurant.desc }}</view>
					<view class="restaurant-tags">
						<view class="tag" v-for="(tag, tagIndex) in restaurant.tags" :key="tagIndex">{{ tag }}</view>
					</view>
				</view>
				<view class="restaurant-arrow">
					<u-icon name="arrow-right" size="24" color="#A8A8A8"></u-icon>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderType: 'takein',
				orderTypeText: '堂食',
				restaurantList: [
					{
						id: 1,
						name: '倚品美食馆（中心店）',
						desc: '营业时间：09:00-22:00 | 距离 0.5km',
						icon: '/static/img/home/icon-1.jpg',
						tags: ['人气热店', '推荐']
					},
					{
						id: 2,
						name: '倚品美食馆（万达店）',
						desc: '营业时间：10:00-21:00 | 距离 1.2km',
						icon: '/static/img/home/icon-2.jpg',
						tags: ['新店开业']
					},
					{
						id: 3,
						name: '倚品美食馆（大学城店）',
						desc: '营业时间：08:00-23:00 | 距离 2.0km',
						icon: '/static/img/home/icon-1.jpg',
						tags: ['学生特惠']
					},
					{
						id: 4,
						name: '倚品美食馆（科技园店）',
						desc: '营业时间：07:30-20:00 | 距离 2.8km',
						icon: '/static/img/home/icon-2.jpg',
						tags: ['企业团餐']
					}
				]
			}
		},
		onLoad(options) {
			if (options.orderType) {
				this.orderType = options.orderType;
				this.orderTypeText = options.orderType === 'takein' ? '堂食' : '打包带走';
			}
		},
		methods: {
			selectRestaurant(restaurant) {
				this.$store.commit('SET_ORDER_TYPE', this.orderType);
				uni.setStorageSync('selectedRestaurant', restaurant);
				uni.navigateTo({
					url: '/subpackageHome/pointSingle/point-single'
				});
			}
		}
	}
</script>

<style lang="scss">
	@import './select-restaurant.scss';
</style>
