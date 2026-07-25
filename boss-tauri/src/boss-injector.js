/**
 * BOSS 海投助手 — Tauri 桌面端注入自动化引擎
 * 集成 CSS Selector 选择器动态匹配、HR 高管识别、以及 DOM 自动化点击
 */
export const BOSS_INJECTOR_SCRIPT = `
(function() {
  if (window.__BOSS_HELPER_INJECTED__) return;
  window.__BOSS_HELPER_INJECTED__ = true;

  console.log('[BossJob-Helper Tauri] 自动化引擎注入成功');

  window.BossEngine = {
    SELECTORS: {
      jobList: '.job-card-wrapper, .job-list-box li',
      jobTitle: '.job-name',
      companyName: '.company-name',
      hrName: '.boss-name, .info-public .name',
      hrTitle: '.boss-title, .info-public .title',
      salary: '.salary',
      btnChat: '.btn-startchat, .btn-chat'
    },

    // 高管 / 老板直招关键词识别
    isBossOrExecutive: function(title) {
      if (!title) return false;
      const keywords = ['创始人', 'CEO', '总经理', '联合创始人', '法人', '老板', '合伙人', 'VP', '总监', '部门经理'];
      return keywords.some(kw => title.includes(kw));
    },

    // 扫描当前页面所有岗位并进行排序筛选
    scanJobs: function() {
      const items = document.querySelectorAll(this.SELECTORS.jobList);
      const results = [];

      items.forEach((item, index) => {
        const titleEl = item.querySelector(this.SELECTORS.jobTitle);
        const compEl = item.querySelector(this.SELECTORS.companyName);
        const hrEl = item.querySelector(this.SELECTORS.hrName);
        const hrTitleEl = item.querySelector(this.SELECTORS.hrTitle);
        const salaryEl = item.querySelector(this.SELECTORS.salary);

        const hrTitleText = hrTitleEl ? hrTitleEl.innerText.trim() : '';
        const isExecutive = this.isBossOrExecutive(hrTitleText);

        results.push({
          index: index,
          title: titleEl ? titleEl.innerText.trim() : '',
          company: compEl ? compEl.innerText.trim() : '',
          hr: hrEl ? hrEl.innerText.trim() : '',
          hrTitle: hrTitleText,
          salary: salaryEl ? salaryEl.innerText.trim() : '',
          isExecutive: isExecutive
        });
      });

      return results;
    }
  };
})();
`;
