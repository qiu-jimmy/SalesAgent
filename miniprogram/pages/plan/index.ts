import { getPlanDetail } from '../../utils/api';
import { consultationRecords, PlanDetail } from '../../utils/mock';

Page({
  data: {
    navStyle: '',
    activeTab: 'summary',
    plan: null as PlanDetail | null,
    records: consultationRecords
  },
  onLoad() {
    this.updateLayout();
    getPlanDetail().then(plan => {
      this.setData({ plan });
    });
  },
  updateLayout() {
    const app = getApp<IAppOption>();
    const navBarHeight = app.globalData.navBarHeight || 88;
    this.setData({ navStyle: `padding-top: ${navBarHeight + 12}px;` });
  },
  switchTab(event: any) {
    this.setData({ activeTab: event.currentTarget.dataset.tab });
  },
  contactAdvisor() {
    wx.showToast({ title: '已为您通知顾问', icon: 'none' });
  },
  applyFullPlan() {
    wx.showToast({ title: '完整方案需顾问审核后开放', icon: 'none' });
  }
});
