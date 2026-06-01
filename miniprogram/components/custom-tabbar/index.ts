Component({
  properties: {
    active: {
      type: String,
      value: 'home'
    }
  },
  data: {
    safeBottom: 0,
    tabs: [
      { key: 'home', label: '首页', path: '/pages/home/index' },
      { key: 'chat', label: '咨询', path: '/pages/chat/index' },
      { key: 'plan', label: '方案', path: '/pages/plan/index' },
      { key: 'profile', label: '我的', path: '/pages/profile/index' }
    ]
  },
  lifetimes: {
    attached() {
      const app = getApp<IAppOption>();
      const info = wx.getSystemInfoSync();
      const safeBottom = app.globalData.safeAreaBottom || (info.safeArea ? Math.max(info.screenHeight - info.safeArea.bottom, 0) : 0);
      this.setData({ safeBottom });
    }
  },
  methods: {
    handleTap(event: any) {
      const index = event.currentTarget.dataset.index;
      const item = this.data.tabs[index];
      if (!item || item.key === this.properties.active) return;
      wx.reLaunch({ url: item.path });
    }
  }
});
