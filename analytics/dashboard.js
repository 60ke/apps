import { css } from './style.js';

const apps = {apps:'应用推荐页',hanmeimei:'韩梅梅',openbridge:'OpenBridge',shima:'拾码',bilibili:'Bilibili Speed Master',pasto:'Pasto',netspeed:'NetSpeed',closeall:'CloseAll',rightenhance:'RightEnhance',req:'Req'};
const surfaces = {web:'网站',popup:'扩展弹窗',settings:'扩展设置',page:'网页助手'};
const actions = {
  theme:'切换主题',lang:'切换语言',prev:'上一项',next:'下一项',all:'全部应用',extensions:'浏览器扩展',desktop:'桌面应用',search:'搜索',github:'访问 GitHub',details:'查看详情',store:'打开商店',releases:'查看版本',site:'访问官网',privacy:'查看隐私说明',about:'关于',close:'关闭',source:'查看源码',download:'下载入口',
  book:'打开生词本',settings:'打开设置',translate:'翻译',read:'朗读',pause:'暂停',stop:'停止',accountLink:'账号授权',service:'翻译服务',target:'目标语言',readMode:'朗读模式',shortcut:'快捷键',floating:'悬浮按钮',auto:'自动弹出',voice:'语音服务',rate:'语速',enVoice:'英语音色',zhVoice:'中文音色',login:'登录',cancelAuth:'取消授权',logout:'退出登录',test:'测试连接',cancelTest:'取消测试',clearTest:'清除结果',csv:'导出 CSV',json:'导出 JSON',git:'GitHub 备份',ghConnect:'连接 GitHub',pushWords:'备份生词',pullWords:'恢复生词',pushConfig:'备份配置',pullConfig:'恢复配置',backup:'备份',restore:'恢复',remove:'移除',play:'播放',dock:'悬浮入口',dismiss:'隐藏',hide:'收起',lookup:'查词',favorite:'收藏',copy:'复制',pronounce:'发音',select:'划词',view:'浏览',daily_unique:'访客人次'
};
const paths=[
'M3 5h18v14H3zM3 10h18M6 7.5h.1M9 7.5h.1',
'M15 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 5a3 3 0 0 1 0 6m1 3q5 0 5 6',
'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
'M9 9l12 5-5 2-2 5zM3 3l2 2M9 2v3M2 9h3M14 4l-2 2M4 14l2-2'
];
const icon=i=>`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`;
const fmt=n=>n.toLocaleString('zh-CN');
const labels=['推荐页浏览','访客人次','产品详情浏览','交互次数'];
const hints=['应用推荐页打开与刷新','同一浏览器每天计一次','网站内的产品详情页','网站和扩展操作，不含浏览'];
function table(headers,rows){
  return `<div class="scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function chart(series){
  const peak=Math.max(1,...series.flatMap(d=>d.values.slice(0,2)));
  const step=Math.ceil(peak/4),top=step*Math.min(peak,4);
  const ticks=Array.from({length:top/step+1},(_,i)=>i*step);
  return `<div class="plot">${ticks.map(n=>`<div class="tick" style="bottom:${100*n/top}%"><span>${fmt(n)}</span></div>`).join('')}
  ${series.map(({day,values:[pv,uv]},i)=>{
    const date=day.slice(5).replace('-','/');
    const desc=`${date}　浏览 ${fmt(pv)} · 访客 ${fmt(uv)}`;
    return `<div tabindex="0" class="group" aria-label="${desc}"><i style="height:${100*pv/top}%"></i><i style="height:${100*uv/top}%"></i><em>${desc}</em>${series.length<=7||i%7===0&&i<27||i===29?`<small>${date}</small>`:''}</div>`;
  }).join('')}</div>`;
}
export async function dashboard(db,days,now=Date.now()){
  const date=i=>new Date(now+28800000-i*86400000).toISOString().slice(0,10);
  const start=date(days-1),end=date(0);
  const {results}=await db.prepare('SELECT day,surface,app,action,total FROM counts WHERE day BETWEEN ? AND ?').bind(start,end).all();
  const daily=new Map(Array.from({length:days},(_,i)=>[date(days-i-1),[0,0,0,0]]));
  const events=new Map(),rank=new Map(),totals=[0,0,0,0];
  for(const {day,surface,app,action,total} of results){
    const key=[surface,app,action].join('/');
    const name=actions[action]||'其他操作';
    const row=events.get(key)||{app:apps[app]||'其他产品',surface:surfaces[surface]||'其他界面',name,n:0};
    row.n+=total;
    events.set(key,row);
    let idx;
    if(action==='daily_unique') idx=1;
    else if(action==='view'){
      if(surface!=='web') continue;
      idx=app==='apps'?0:2;
    }else{
      idx=3;
      rank.set(name,(rank.get(name)||0)+total);
    }
    totals[idx]+=total;
    daily.get(day)[idx]+=total;
  }
  const series=Array.from(daily,([day,values])=>({day,values}));
  const ranking=[...rank].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh')).slice(0,5);
  const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>应用数据概览 · 60ke Apps</title><style>${css}</style></head><body>
<header><div class="wrap line"><strong><i></i>60ke Apps</strong><a href="https://60ke.github.io/apps/" target="_blank" rel="noopener noreferrer">打开应用页 ↗</a></div></header>
<main class="wrap"><div class="line intro"><div><h1>应用数据概览</h1><p>${days===1?end:start+' 至 '+end} · 北京时间</p></div>
<nav aria-label="统计周期">${[1,7,30].map(n=>`<a href="?days=${n}" ${days===n?'aria-current="page"':''}>${n===1?'今天':'近 '+n+' 天'}</a>`).join('')}</nav></div>
<section class="metrics">${labels.map((l,i)=>`<article>${icon(i)}<div>${l}<b>${fmt(totals[i])}</b><p>${hints[i]}</p></div></article>`).join('')}</section>
<div class="panels"><article><div class="line"><h2>访问趋势</h2><div class="legend"><span>推荐页浏览</span><span>访客人次</span></div></div>${chart(series)}
<details><summary>每日明细</summary>${table(['日期',...labels],series.reverse().map(d=>[d.day,...d.values.map(fmt)]))}</details></article>
<article><div class="line"><h2>热门操作</h2><p>次数 / 交互占比</p></div>
${ranking.map(([name,n])=>`<div class="rank"><span>${name}</span><div><i style="width:${100*n/totals[3]}%"></i></div><b>${fmt(n)}</b><p>${+(100*n/totals[3]).toFixed(1)}%</p></div>`).join('')||'<p class="empty">这段时间还没有交互记录</p>'}</article></div>
<article><div class="line"><h2>事件明细</h2><p>按次数从高到低</p></div>
${events.size?table(['产品','界面','操作','次数'],[...events.values()].sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name,'zh')).map(r=>[r.app,`<span class="badge">${r.surface}</span>`,r.name,fmt(r.n)])):'<p class="empty">所选时段暂无事件，可切换到更长的时间范围。</p>'}</article>
<footer>访客人次为每日独立访客之和。扩展界面的浏览仅在事件明细中展示。</footer></main></body></html>`;
  return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'"}});
}
