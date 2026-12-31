// ===== BOSS直聘 关键 DOM 选择器与页面映射 =====

const DEFAULT_SELECTORS = {
  jobs: {
    jobCard: 'li.job-card-box, .job-card-box',
    jobName: '.job-name',
    jobSalary: '.salary, .job-salary',
    tagList: '.tag-list li, .job-tag',
    company: 'a[href*="/gongsi/"], .boss-info, .company-text .name a, .company-text .name, .company-text, .company-name a, .company-name, [class*="company-name"]',
    immediateChatBtn: 'a.op-btn-chat, .op-btn-chat, a.btn-startchat, .btn-startchat',
    jobDetailBox: '.job-detail-box, .job-detail, .detail-content',
    jobDesc: '.job-sec-text, .job-detail-box p.desc, .job-detail-box .desc, [class*="job-sec"], [class*="job-desc"]',
    bossActiveTime: '.boss-active-time',
    bossOnlineTag: '.boss-online-tag',
    headhuntingIcon: '.job-tag-icon',
    nextPage: '.options-pages .next:not(.disabled), .pagination .next:not(.disabled)',
    jobArea: '.company-location, .job-area, .job-location'
  },
  chat: {
    userList: '.user-list-content li, .user-item, [class*="user-list"] li',
    userName: '.geek-name, .name-text, [class*="name"]',
    userCompany: '.title-box .name-box, [class*="company"]',
    chatInput: '#chat-input, div.chat-input, [contenteditable="true"]',
    btnSend: 'button.btn-send, .btn-send',
    imageUpload: '.btn-sendimg input[type=file], .toolbar input[type=file]',
    messageSent: '.item-myself, .message-self',
    toolbarBtns: '.toolbar-btn',
    resumeBtn: '.toolbar-btn',
    greetingModal: '.default-btn.cancel-btn'
  }
};

const CITY_MAP = {
  '全国': '100010000', '北京': '101010100', '上海': '101020100', '广州': '101280100',
  '深圳': '101280600', '杭州': '101210100', '成都': '101270100', '南京': '101190100',
  '武汉': '101200100', '西安': '101110100', '厦门': '101230200', '苏州': '101190400',
  '天津': '101030100', '重庆': '101040100', '长沙': '101250100', '郑州': '101180100',
  '青岛': '101120200', '合肥': '101220100', '宁波': '101210400', '东莞': '101281600',
  '佛山': '101280800', '无锡': '101190200', '济南': '101120100', '大连': '101070200',
  '福州': '101230100', '哈尔滨': '101050100', '沈阳': '101070100', '长春': '101060100',
  '昆明': '101290100', '南宁': '101300100', '贵阳': '101260100', '兰州': '101160100',
  '南昌': '101240100', '太原': '101100100', '海口': '101310100', '石家庄': '101090100',
  '呼和浩特': '101080100', '银川': '101170100', '西宁': '101150100', '乌鲁木齐': '101130100'
};

const CONFIG = {
  MAX_COLLECT_PER_CITY: 20,
  PEAK_HOURS: [
    { start: 9, end: 11 },
    { start: 14, end: 17 }
  ],
  COMPANY_CHECK: {
    REJECT_THRESHOLD: 4
  }
};

let activeSelectors = JSON.parse(JSON.stringify(DEFAULT_SELECTORS));

function applyRemoteSelectors(remote) {
  if (!remote) return;
  if (remote.jobs) Object.assign(activeSelectors.jobs, remote.jobs);
  if (remote.chat) Object.assign(activeSelectors.chat, remote.chat);
}

const SELECTORS = new Proxy(activeSelectors, {
  get(target, prop) {
    return target[prop];
  }
});
