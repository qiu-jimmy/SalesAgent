export type ProductTheme = 'tech' | 'nature' | 'history';

export interface RecommendItem {
  id: string;
  title: string;
  days: string;
  grade: string;
  fit: number;
  desc: string;
  reason: string;
  tags: string[];
  theme: ProductTheme;
  icon: string;
  image: string;
}

export interface PlanDetail {
  id: string;
  status: 'approved' | 'pending' | 'supplement';
  statusText: string;
  name: string;
  summary: string[];
  priceRange: string;
  validTime: string;
  tips: string;
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  content: string;
  time: string;
}

export const recommendList: RecommendItem[] = [
  {
    id: 'tech',
    title: '科技创新探索营',
    days: '3-5 天',
    grade: '初中生',
    fit: 95,
    desc: '围绕人工智能、机器人与科学实验体验，帮助学生建立工程思维与问题解决能力。',
    reason: '你的需求中包含科技兴趣、初中阶段和中等预算，该方向匹配度较高。',
    tags: ['AI 科技', '项目实践', '创新思维'],
    theme: 'tech',
    icon: 'AI',
    image: '/assets/images/products/product-tech.png'
  },
  {
    id: 'nature',
    title: '自然生态探究营',
    days: '3-5 天',
    grade: '小初高可选',
    fit: 88,
    desc: '通过自然观察、生态记录与科学探究任务，培养学生的观察力和研究表达能力。',
    reason: '适合希望兼顾户外体验、科学探究和团队协作的家庭。',
    tags: ['自然观察', '生态研究', '团队协作'],
    theme: 'nature',
    icon: 'ECO',
    image: '/assets/images/products/product-nature.png'
  },
  {
    id: 'history',
    title: '历史文化研学营',
    days: '3-5 天',
    grade: '小学高年级以上',
    fit: 82,
    desc: '以城市文化、博物馆学习与主题任务为核心，提升学生的人文理解与表达能力。',
    reason: '如果你希望孩子提升文化素养与讲述表达能力，该方向可作为备选。',
    tags: ['文化探究', '博物馆', '表达训练'],
    theme: 'history',
    icon: 'HIS',
    image: '/assets/images/products/product-history.png'
  }
];

export const planDetail: PlanDetail = {
  id: 'plan-tech-001',
  status: 'approved',
  statusText: '已审批',
  name: '科技创新探索营（3 天 2 晚）',
  summary: [
    '走进名校实验室，体验前沿科技主题课程。',
    '由专业研学老师进行启发式授课，激发创新思维。',
    '通过团队项目实践，提升协作表达与综合能力。',
    '全程配置安全保障机制，重要节点由顾问确认。'
  ],
  priceRange: '¥3,000 - ¥4,500 / 人',
  validTime: '2026-06-01 至 2026-06-15',
  tips: '当前仅展示审批后的脱敏方案摘要。完整行程、供应商、住宿、车辆、导师、成本和毛利等敏感信息不会在小程序端展示。'
};

export const chatOpening: ChatMessage = {
  id: 'm-0',
  role: 'ai',
  content: '您好，我是研学智能顾问小研。为了更好地推荐研学方向，请问学生目前是几年级？',
  time: '刚刚'
};

export const consultationRecords = [
  '学生年级：初中二年级',
  '研学天数：3-5 天',
  '预算范围：3000-5000 元',
  '兴趣方向：科技创新、科学实验、团队项目',
  '系统判断：适合先查看科技创新探索营方向，复杂报价需顾问审核后反馈。'
];

export const sensitiveKeywords = ['供应商', '酒店', '住宿', '车辆', '导师名单', '成本', '毛利', '报价明细', '完整行程', '资源明细'];
