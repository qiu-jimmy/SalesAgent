import { getRecommendList } from '../../utils/api';
import { RecommendItem } from '../../utils/mock';

Page({
  data: {
    navStyle: '',
    bottomActionStyle: '',
    loading: true,
    list: [] as RecommendItem[],
    selectedId: 'tech'
  },
  onLoad() {
    this.updateLayout();
    getRecommendList({ grade: '初中生', days: '3-5 天', budget: '3000-5000 元' }).then(list => {
      this.setData({ list, loading: false, selectedId: list[0]?.id || '' });
    });
  },
  updateLayout() {
    const app = getApp<IAppOption>();
    const info = wx.getSystemInfoSync();
    const navBarHeight = app.globalData.navBarHeight || 88;
    const safeBottom = app.globalData.safeAreaBottom || (info.safeArea ? Math.max(info.screenHeight - info.safeArea.bottom, 0) : 0);
    this.setData({
      navStyle: `padding-top: ${navBarHeight + 12}px;`,
      bottomActionStyle: `bottom: ${safeBottom + 86}px;`
    });
  },
  handleSelect(event: any) {
    this.setData({ selectedId: event.detail.id });
    wx.showToast({ title: '已选择方向', icon: 'none' });
  },
  showMore() {
    wx.showToast({ title: '更多方向将由顾问补充推荐', icon: 'none' });
  },
  goLead() {
    wx.navigateTo({ url: `/pages/lead/index?product=${this.data.selectedId}` });
  }
});
