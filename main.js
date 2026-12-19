'use strict';
const $=s=>document.querySelector(s);
const notes=[
['会议跟进','会议结束，怎么跟进行动项？','让会议纪要变成行动清单','会议结束前，请每位负责人确认一遍自己的任务。','会议纪要只需要写清三件事：谁负责、交付什么、何时完成。','会后把这三项放进同一张表，下次开会先看哪些事项还没有完成。','会议 纪要 责任 截止 行动 复盘 跟进 项目'],
['提示词','新手怎样写好提示词？','新手如何写好第一条提示词','与其先介绍角色，不如先说要解决的问题。','先写目标，再给出材料，最后描述你希望看到的输出格式。用一个小样例核对结果。','比如把一段讨论整理成三列，列出负责人、交付物和日期。','新手 提示词 提问 AI 入门 prompt'],
['视频创作','视频脚本怎么开头？','视频脚本的第一句话','观众在开头几秒就会决定要不要继续看。','把观众最熟悉的问题放在开头，接着用一个具体镜头展示变化。','拍一条桌面整理视频时，先拍自己找不到充电线的瞬间。','视频 短片 创作 开头 脚本'],
['读书笔记','怎么记住读过的内容？','给读书笔记加一道问题','画线之后，给自己留一道能检验理解的问题。','合上书后用自己的话回答一个问题，再翻回原文核对。','第二天再答一次，标出仍然说不清楚的地方。','读书 阅读 笔记 记住 复习 学习'],
['自动化','自动化从哪一步开始？','自动化工作流的设计','先选择频繁发生、规则明确的小任务。','先用一条真实样例走通流程，再加入失败检查和人工确认。','最后观察重复运行是否会生成两份结果。','自动化 流程 工作流 错误'],
['编程入门','如何选第一个编程项目？','编程入门的第一个小项目','先从自己正在做的事里找题目。','选择每天都想用的小功能，先实现最简单的原型。','例如写一个小脚本，按日期归类下载的文档。','编程 开发 原型 代码']];
function node(tag,parent,text){let el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
function search(){
 const q=$('#query').value.toLowerCase().replace(/[\s，。？！、,.!?]/g,'');
 let best=0,found=-1;
 notes.forEach((n,i)=>{const s=n.join('').toLowerCase();let score=0;
 for(let k=0;k<q.length-1;k++)if(s.includes(q.slice(k,k+2)))score++;
 for(const t of n[6].toLowerCase().split(' '))if(q.includes(t))score+=3;
 if(q.length===1&&s.includes(q))score++;
 if(score>best){best=score;found=i}});
 const root=$('#answer');root.replaceChildren();[...$('#prompts').children].forEach((e,i)=>e.setAttribute('aria-pressed',i===found));
 if(found<0){node('p',root,q?'示例笔记里没找到相关片段。':'想找哪一段？');node('small',root,'试试上方的话题，或搜索「自动化」「编程」和「复习」。');return}
 const [, ,name,before,excerpt,after]=notes[found];
 node('small',root,'原文摘录');node('p',root,excerpt);const details=node('details',root,'');
 node('summary',details,'查看出处 · '+name);node('p',details,before+excerpt+after)
}
notes.slice(0,4).forEach(n=>{const b=node('button',$('#prompts'),n[0]);b.onclick=()=>{$('#query').value=n[1];search()}});
$('#form').onsubmit=e=>{e.preventDefault();search()};search();
const stage=$('.stage'),dialog=$('#zoom');
document.querySelectorAll('[data-screen]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-screen]').forEach(t=>t.setAttribute('aria-pressed',t===b));
 stage.dataset.img=b.dataset.screen;stage.querySelector('img').src=b.dataset.screen;stage.querySelector('img').alt=b.querySelector('strong').textContent+'演示截图';
});
document.querySelectorAll('[data-img]').forEach(b=>b.onclick=()=>{dialog.querySelector('img').src=b.dataset.img;dialog.showModal()});
$('#close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#request').onclick=async()=>{const text='你好，我想在 Windows 电脑上试用拾记个人版，方便发我最新的 NotesStudio.exe 和使用说明吗？';
 try{await navigator.clipboard.writeText(text);$('#feedback').textContent='已复制，请发给邀请人'}catch{$('#feedback').textContent=text}};