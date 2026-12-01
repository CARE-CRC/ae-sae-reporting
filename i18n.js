window.I18N={"ae": {"en": {"_title": "AE / SAE Reporting Guide — C.A.R.E.", "org_name": "C.A.R.E.", "badge": "Safety Reporting · Quick Reference", "hero_title": "AE / SAE Reporting Guide", "hero_desc": "A quick-reference guide to adverse-event definitions, reporting timelines and workflow — bilingual, source-aware, and built for the site team.", "hero_btn": "View Timelines", "hero_data": "Raw Data", "defs_tag": "01 / Definitions", "defs_title": "Key Terms", "tl_tag": "02 / Timelines", "tl_title": "Reporting Windows", "disclaimer": "General reference based on ICH-GCP and common requirements. Actual timelines follow the approved protocol, current regulations and your SOPs.", "th_event": "Event", "th_window": "Reporting Window", "th_to": "Report To", "flow_tag": "03 / Workflow", "flow_title": "Five Steps", "rf_tag": "04 / Red Flags", "rf_title": "Common Pitfalls", "foot_note": "Dedicated to subject safety and data integrity.", "foot_home": "Organization Home ↑", "nav_defs": "Definitions", "nav_timelines": "Timelines", "nav_flow": "Workflow", "nav_redflags": "Red Flags"}, "zh": {"_title": "AE / SAE 报告指南 — C.A.R.E.", "org_name": "C.A.R.E.", "badge": "安全性报告 · 快速参考", "hero_title": "AE / SAE 报告指南", "hero_desc": "不良事件定义、报告时限与工作流程的快速参考——双语、有据可依、为研究中心团队而建。", "hero_btn": "查看时限", "hero_data": "原始数据", "defs_tag": "01 / 定义", "defs_title": "关键术语", "tl_tag": "02 / 时限", "tl_title": "报告窗口", "disclaimer": "基于 ICH-GCP 与常见要求的通用参考。实际时限以已批准方案、现行法规与内部 SOP 为准。", "th_event": "事件", "th_window": "报告时限", "th_to": "报告对象", "flow_tag": "03 / 流程", "flow_title": "五个步骤", "rf_tag": "04 / 警示", "rf_title": "常见疏漏", "foot_note": "致力于受试者安全与数据完整性。", "foot_home": "组织主页 ↑", "nav_defs": "定义", "nav_timelines": "时限", "nav_flow": "流程", "nav_redflags": "警示"}}};

(function(){
  var PAGE=document.body.getAttribute('data-page')||'home';
  var D=(window.I18N||{})[PAGE]||{};
  function cur(){return localStorage.getItem('site-lang')||'en';}
  function setLang(lang){
    if(lang!=='en'&&lang!=='zh')lang='en';
    localStorage.setItem('site-lang',lang);
    document.documentElement.setAttribute('lang',lang==='zh'?'zh-CN':'en');
    document.querySelectorAll('.lang-switch button').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-lang')===lang)});
    var d=D[lang]||{};
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k=el.getAttribute('data-i18n');
      if(d[k]!==undefined){
        if(el.getAttribute('data-i18n-html')==='1'){el.innerHTML=d[k]}
        else{el.textContent=d[k]}
      }
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function(el){
      var k=el.getAttribute('data-i18n-title');
      if(d[k]!==undefined){el.setAttribute('title',d[k])}
    });
    if(d._title){document.title=d._title}
    if(PAGE==='home' && typeof window.restartTyped==='function'){window.restartTyped(d._typed||[])}
  }
  window.setLang=setLang;
  document.addEventListener('DOMContentLoaded',function(){setLang(cur())});
})();
