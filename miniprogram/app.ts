App<IAppOption>({
  globalData: {
    safeAreaTop: 0,
    statusBarHeight: 0
  },
  onLaunch() {
    const info = wx.getSystemInfoSync();
    this.globalData.safeAreaTop = info.safeArea?.top || info.statusBarHeight || 0;
    this.globalData.statusBarHeight = info.statusBarHeight || 0;
  }
});
