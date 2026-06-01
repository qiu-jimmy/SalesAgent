import { chatOpening, ChatMessage } from '../../utils/mock';
import { getOptionsByStep, sendChatMessage } from '../../utils/api';

Page({
  data: {
    messages: [chatOpening] as ChatMessage[],
    currentStep: 0,
    quickOptions: getOptionsByStep(0),
    inputValue: '',
    isTyping: false,
    completed: false,
    scrollIntoView: 'msg-m-0',
    navStyle: '',
    messageListStyle: '',
    chatBottomStyle: ''
  },
  onLoad(query: any) {
    this.updateLayout();
    if (query && query.question) {
      const question = decodeURIComponent(query.question);
      setTimeout(() => this.handleSend(question), 360);
    }
  },
  updateLayout() {
    const app = getApp<IAppOption>();
    const info = wx.getSystemInfoSync();
    const navBarHeight = app.globalData.navBarHeight || 88;
    const safeBottom = app.globalData.safeAreaBottom || (info.safeArea ? Math.max(info.screenHeight - info.safeArea.bottom, 0) : 0);
    const windowHeight = app.globalData.windowHeight || info.windowHeight || 667;
    const tabbarHeight = 112 + safeBottom;
    const inputAreaHeight = 146;
    const messageListHeight = Math.max(windowHeight - navBarHeight - inputAreaHeight - tabbarHeight - 18, 320);
    this.setData({
      navStyle: `padding-top: ${navBarHeight + 12}px;`,
      messageListStyle: `height: ${messageListHeight}px;`,
      chatBottomStyle: `bottom: ${safeBottom + 86}px;`
    });
  },
  handleInput(event: any) {
    this.setData({ inputValue: event.detail.value });
  },
  handleQuickReply(event: any) {
    const text = event.currentTarget.dataset.text;
    this.handleSend(text);
  },
  sendInput() {
    const text = (this.data.inputValue || '').trim();
    if (!text) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }
    this.handleSend(text);
  },
  handleSend(text: string) {
    if (this.data.isTyping) return;
    const userMessage: ChatMessage = {
      id: `m-${Date.now()}`,
      role: 'user',
      content: text,
      time: '刚刚'
    };
    const messages = [...this.data.messages, userMessage];
    this.setData({
      messages,
      inputValue: '',
      isTyping: true,
      quickOptions: [],
      scrollIntoView: `msg-${userMessage.id}`
    });

    sendChatMessage(text, this.data.currentStep).then(result => {
      const aiMessage: ChatMessage = {
        id: `m-${Date.now() + 1}`,
        role: 'ai',
        content: result.reply,
        time: '刚刚'
      };
      const nextMessages = [...this.data.messages, aiMessage];
      this.setData({
        messages: nextMessages,
        currentStep: result.nextStep,
        quickOptions: result.options,
        completed: result.completed,
        isTyping: false,
        scrollIntoView: result.completed ? 'collected' : `msg-${aiMessage.id}`
      });
    });
  },
  goRecommend() {
    wx.navigateTo({ url: '/pages/recommend/index' });
  }
});
