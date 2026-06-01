Page({
  data: {
    topStyle: '',
    quickTags: [
      { title: '研学亮点', desc: '查看适合孩子的成长收获', icon: '星', className: 'quick-blue', question: '请介绍一下研学项目的亮点' },
      { title: '适合年级', desc: '按学段匹配推荐方向', icon: '级', className: 'quick-green', question: '初中生适合哪些研学方向' },
      { title: '热门主题', desc: '科技、生态、人文方向', icon: '热', className: 'quick-orange', question: '最近热门的研学主题有哪些' }
    ]
  },
  onLoad() {
    const app = getApp<IAppOption>();
    const navBarHeight = app.globalData.navBarHeight || 88;
    this.setData({ topStyle: `padding-top: ${navBarHeight + 14}px;` });
  },
  startChat() {
    wx.navigateTo({ url: '/pages/chat/index' });
  },
  handleQuickAsk(event: any) {
    const question = encodeURIComponent(event.currentTarget.dataset.question || '');
    wx.navigateTo({ url: `/pages/chat/index?question=${question}` });
  }
});
