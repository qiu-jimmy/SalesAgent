import { submitLeadForm } from '../../utils/api';
import { isMainlandPhone, isNonEmpty, normalizeInput } from '../../utils/validators';

Page({
  data: {
    navStyle: '',
    selectedProduct: '',
    agreed: false,
    gradeOptions: ['小学高年级', '初中生', '高中生', '其他'],
    timeOptions: ['今天方便', '工作日白天', '工作日晚上', '周末方便'],
    form: {
      name: '',
      phone: '',
      region: '',
      grade: '初中生',
      consultTime: '工作日晚上'
    }
  },
  onLoad(query: any) {
    const app = getApp<IAppOption>();
    const navBarHeight = app.globalData.navBarHeight || 88;
    this.setData({ selectedProduct: query.product || '', navStyle: `padding-top: ${navBarHeight + 12}px;` });
  },
  handleInput(event: any) {
    const field = event.currentTarget.dataset.field;
    this.setData({ [`form.${field}`]: event.detail.value });
  },
  handleGradeChange(event: any) {
    const index = Number(event.detail.value);
    this.setData({ 'form.grade': this.data.gradeOptions[index] });
  },
  handleTimeChange(event: any) {
    const index = Number(event.detail.value);
    this.setData({ 'form.consultTime': this.data.timeOptions[index] });
  },
  toggleAgreement() {
    this.setData({ agreed: !this.data.agreed });
  },
  contactNow() {
    wx.showToast({ title: '顾问联系方式已为您记录', icon: 'none' });
  },
  submitForm() {
    const form = {
      ...this.data.form,
      name: normalizeInput(this.data.form.name),
      phone: normalizeInput(this.data.form.phone),
      selectedProduct: this.data.selectedProduct
    };
    if (!isNonEmpty(form.name)) {
      wx.showToast({ title: '请填写联系人姓名', icon: 'none' });
      return;
    }
    if (!isMainlandPhone(form.phone)) {
      wx.showToast({ title: '请输入正确手机号', icon: 'none' });
      return;
    }
    if (!this.data.agreed) {
      wx.showToast({ title: '请先同意隐私政策', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '提交中' });
    submitLeadForm(form).then(() => {
      wx.hideLoading();
      wx.showToast({ title: '提交成功', icon: 'success' });
      setTimeout(() => {
        wx.redirectTo({ url: '/pages/plan/index' });
      }, 700);
    });
  }
});
