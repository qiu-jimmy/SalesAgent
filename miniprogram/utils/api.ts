import { recommendList, planDetail, sensitiveKeywords } from './mock';

export interface LeadFormPayload {
  name: string;
  phone: string;
  region: string;
  grade: string;
  consultTime: string;
  selectedProduct?: string;
}

const delay = <T>(data: T, time = 360): Promise<T> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(data), time);
  });
};

export function getRecommendList(params?: Record<string, unknown>) {
  console.log('mock getRecommendList params:', params || {});
  return delay(recommendList);
}

export function submitLeadForm(payload: LeadFormPayload) {
  console.log('mock submitLeadForm payload:', payload);
  return delay({
    success: true,
    leadId: 'lead-' + Date.now(),
    message: '已提交线索，顾问将审核需求后联系您。'
  }, 520);
}

export function getPlanDetail(planId = 'plan-tech-001') {
  console.log('mock getPlanDetail planId:', planId);
  return delay(planDetail);
}

export function sendChatMessage(content: string, step: number) {
  const hitSensitive = sensitiveKeywords.some(keyword => content.indexOf(keyword) > -1);
  if (hitSensitive) {
    return delay({
      reply: '这个问题涉及完整行程、资源或报价明细。为保护方案资产与报价策略，小程序端暂不展示相关敏感内容，我已为您转接人工顾问继续确认。',
      nextStep: step,
      completed: step >= 3,
      options: step >= 3 ? [] : getOptionsByStep(step)
    }, 650);
  }

  const nextStep = step + 1;
  const questionMap: Record<number, string> = {
    1: '了解了。请问您计划安排几天的研学活动？',
    2: '好的。请问单人预算大概在哪个范围？',
    3: '收到。孩子更感兴趣的方向是什么？例如科技创新、自然生态或历史文化。',
    4: '已初步了解您的需求。我会先为您推荐合适的研学方向，完整方案和正式报价需要顾问审核后再反馈。'
  };

  return delay({
    reply: questionMap[nextStep] || questionMap[4],
    nextStep,
    completed: nextStep >= 4,
    options: getOptionsByStep(nextStep)
  }, 650);
}

export function getOptionsByStep(step: number): string[] {
  if (step === 0) return ['小学五年级', '初中二年级', '高中一年级'];
  if (step === 1) return ['1-2 天', '3-5 天', '5-7 天'];
  if (step === 2) return ['3000 元以下', '3000-5000 元', '5000-8000 元', '8000 元以上'];
  if (step === 3) return ['科技创新', '自然生态', '历史文化', '升学规划'];
  return [];
}
