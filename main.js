const measured=["会议结束前，请每位负责人确认一遍自己的任务。会议纪要只需要写清三件事：谁负责、交付什么、何时完成。会后把这三项放进同一张表，下次开会先看哪些事项还没有完成。", "与其先介绍角色，不如先说要解决的问题。先写目标，再给出材料，最后描述你希望看到的输出格式。用一个小样例核对结果。比如把一段讨论整理成三列，列出负责人、交付物和日期。", "观众在开头几秒就会决定要不要继续看。把观众最熟悉的问题放在开头，接着用一个具体镜头展示变化。拍一条桌面整理视频时，先拍自己找不到充电线的瞬间。", "画线之后，给自己留一道能检验理解的问题。合上书后用自己的话回答一个问题，再翻回原文核对。第二天再答一次，标出仍然说不清楚的地方。", "先选择频繁发生、规则明确的小任务。先用一条真实样例走通流程，再加入失败检查和人工确认。最后观察重复运行是否会生成两份结果。", "先从自己正在做的事里找题目。选择每天都想用的小功能，先实现最简单的原型。例如写一个小脚本，按日期归类下载的文档。"];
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
 const preset=notes.findIndex(n=>n[1]===$('#query').value.trim());
 if(preset>=0)found=preset;
 else if(best<2)found=-1;
 const root=$('#answer');root.replaceChildren();[...$('#prompts').children].forEach((e,i)=>e.setAttribute('aria-pressed',i===found));
 if(found<0){node('p',root,q?'示例笔记里没找到相关片段。':'想找哪一段？');node('small',root,'试试上方的话题，或搜索「自动化」「编程」和「复习」。');return}
 const [, ,name,before,excerpt,after]=notes[found];
 node('small',root,preset>=0?'桌面版实测 · 首条摘录':'网页关键词匹配 · 样例片段');node('p',root,preset>=0?measured[preset]:excerpt);const details=node('details',root,'');
 node('summary',details,'查看出处 · '+name);node('p',details,before+excerpt+after)
}
notes.forEach(n=>{const b=node('button',$('#prompts'),n[0]);b.onclick=()=>{$('#query').value=n[1];search()}});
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
const textForAI="请在我这台 Windows x64 电脑上安装并验证「拾记 NotesStudio v1.1.1（Build 6）」。你需要能访问本机文件并运行程序。若只有网页聊天能力，请说明无法代装，不要声称已经完成。\n\n一、先检查环境\n检查系统架构、Microsoft Edge 和已有拾记版本。若同版本或更高版本已经可以使用，不要降级或重复安装。不要关闭正在运行的工作台，不删除浏览器数据、旧版程序、笔记或登录信息。若旧版服务正在运行，提醒我先保存工作并在工作台点「关闭服务」，再继续切换。\n\n二、只从可信位置取得文件\n优先使用我明确提供的 NotesStudio.exe 或我的下载目录中同名文件。若没有，且已登录的 GitHub 账号有仓库读取权限，将以下命令放在新建的空暂存目录中执行：\ngh release download v1.1.1 --repo Fizz0x11/fizz-notes-studio --pattern NotesStudio.exe\n也可用已获授权的浏览器打开 https://github.com/Fizz0x11/fizz-notes-studio/releases/tag/v1.1.1 ，在 Assets 中下载 NotesStudio.exe。\n仓库是私有的。遇到 404、没有权限或缺少程序时，停在这里，让我向邀请人索取 EXE 或仓库读取权限。不使用其他下载站，不索取密码、验证码、令牌或 Cookie。用已有 EXE 安装无需 GitHub CLI。\n\n三、校验后再运行\n用 PowerShell 的 Get-FileHash -Algorithm SHA256 核对下载文件。此版本 NotesStudio.exe 的 SHA-256 应为\n27d49cd7ffd8c8b1cfb164ccc9a1c220cefa65f13513b7959a1ca01eb27422fe\n不一致就停止，不运行程序。若系统阻止运行，不要关闭安全防护。用普通用户权限把文件放入 %LOCALAPPDATA%\\Programs\\NotesStudio\\v1.1.1\\，给桌面创建「拾记」快捷方式。已有不同目标的快捷方式请保留。\n\n四、启动和验收\n在程序所在目录执行 .\\NotesStudio.exe version 和 .\\NotesStudio.exe self-test，等待进程结束并读取输出。预期分别为 NotesStudio 6 和 OK。无参数启动程序，等待本机工作台出现。运行 .\\NotesStudio.exe status，确认返回 ok 为 true 且 build 为 6。ready 为 false 仅表示 Get 尚未连接。执行 .\\NotesStudio.exe skill 读取使用说明。不要为验收提交链接、导入我的私人资料或登录账号。\n最后告诉我程序路径、快捷方式、校验结果、版本和工作台状态。若后续需要收录，请让我本人在专用 Edge 窗口完成 Get 登录。只有在我明确授权后才可提交真实任务。";
$('#promptText').textContent=textForAI;
async function copyToAI(button,content){
 try{await navigator.clipboard.writeText(content);button.textContent='已复制';setTimeout(()=>button.textContent=button.id==='copyAI'?'复制给 AI':'复制完整提示词',2400)}
 catch{document.querySelector('.instructions').open=true;const range=document.createRange();range.selectNodeContents($('#promptText'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);$('#copyStatus').textContent='已选中完整提示词，请复制后发送给本机 AI。'}
}
$('#copyAI').onclick=()=>copyToAI($('#copyAI'),'请读取以下安装说明，帮我在这台 Windows 电脑安装并验收拾记。先核对安装包校验值，不要登录 Get 或提交任务。 '+$('#installLink').href);
$('#copyAll').onclick=()=>copyToAI($('#copyAll'),textForAI);

const modes={use:["请按 https://fizz0x11.github.io/fizz-notes-studio-site/use.txt 只读检索我指定的拾记知识包，找出 3 篇适合 AI 新手的笔记，给我一份三天练习计划，附标题、记录序号和对应摘录。",'只需知识包或备份和能读本机文件的 AI。','#use','看调用示例 →'],setup:["请按 https://fizz0x11.github.io/fizz-notes-studio-site/install.txt 在这台 Windows 电脑安装并验收拾记，先核对安装包，不登录 Get、不提交任务。",'私有测试需仓库权限或邀请人提供的 EXE。','#install','看安装说明 →']};
function switchPrompt(mode){
 const [line,tip,url,label]=modes[mode];
 $('#oneLine').textContent=line;$('#handoffStatus').textContent=tip;
 $('#how').href=url;$('#how').textContent=label;
 document.querySelectorAll('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.mode===mode)));
}
document.querySelectorAll('[data-mode]').forEach(el=>el.onclick=()=>switchPrompt(el.dataset.mode));
switchPrompt('use');
$('#oneCopy').onclick=async()=>{
 const line=$('#oneLine');
 try{await navigator.clipboard.writeText(line.textContent);$('#handoffStatus').textContent='已复制，请粘贴到你自己的 AI。'}
 catch{const range=document.createRange();range.selectNodeContents(line);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);$('#handoffStatus').textContent='提示词已选中，请手动复制。'}
};
