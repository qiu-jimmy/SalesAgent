Page({
  data: {
    navStyle: '',
    menus: [
      { title: '我的咨询', icon: '聊', action: 'chat', className: 'icon-blue' },
      { title: '我的方案', icon: '案', action: 'plan', className: 'icon-green' },
      { title: '联系顾问', icon: '顾', action: 'advisor', className: 'icon-orange' },
      { title: '常见问题', icon: '问', action: 'faq', className: 'icon-cyan' },
      { title: '隐私政策', icon: '隐', action: 'privacy', className: 'icon-blue' }
    ]
  },
  onLoad() {
    const app = getApp<IAppOption>();
    const navBarHeight = app.globalData.navBarHeight || 88;
    this.setData({ navStyle: `padding-top: ${navBarHeight + 12}px;` });
  },
  handleMenu(event: any) {
    const action = event.currentTarget.dataset.action;
    if (action === 'chat') {
      wx.navigateTo({ url: '/pages/chat/index' });
      return;
    }
    if (action === 'plan') {
      wx.navigateTo({ url: '/pages/plan/index' });
      return;
    }
    if (action === 'advisor') {
      wx.showToast({ title: '已为您通知顾问', icon: 'none' });
      return;
    }
    wx.showToast({ title: '功能演示占位', icon: 'none' });
  }
});
