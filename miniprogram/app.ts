App<IAppOption>({
  globalData: {
    safeAreaTop: 0,
    statusBarHeight: 0,
    menuButtonTop: 0,
    menuButtonHeight: 0,
    navBarHeight: 88,
    safeAreaBottom: 0,
    windowHeight: 0,
    screenHeight: 0
  },
  onLaunch() {
    const info = wx.getSystemInfoSync();
    const menuButton = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null;
    const statusBarHeight = info.statusBarHeight || 0;
    const safeAreaTop = info.safeArea?.top || statusBarHeight;
    const safeAreaBottom = info.safeArea ? Math.max(info.screenHeight - info.safeArea.bottom, 0) : 0;
    const menuButtonTop = menuButton?.top || statusBarHeight + 8;
    const menuButtonHeight = menuButton?.height || 32;
    const navBarHeight = menuButtonTop + menuButtonHeight + Math.max(menuButtonTop - statusBarHeight, 8);

    this.globalData.safeAreaTop = safeAreaTop;
    this.globalData.statusBarHeight = statusBarHeight;
    this.globalData.menuButtonTop = menuButtonTop;
    this.globalData.menuButtonHeight = menuButtonHeight;
    this.globalData.navBarHeight = navBarHeight;
    this.globalData.safeAreaBottom = safeAreaBottom;
    this.globalData.windowHeight = info.windowHeight || 0;
    this.globalData.screenHeight = info.screenHeight || 0;
  }
});
