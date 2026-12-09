import{C as e,Et as t,H as n,_t as r,f as i,h as a,st as o,x as s}from"./chunk-B1ThM6Rg.js";import{c,l}from"./chunk-CpCUYUCu.js";import{i as u,t as d}from"./chunk-CxEE9qdr.js";var f={class:`flex flex-col gap-4 h-600px`},p={class:`flex items-center gap-3 p-2 bg-gray-50 rounded`},m=[`max`],h={class:`flex-1 min-h-0 border rounded overflow-hidden`},g=e({__name:`virtual`,setup(e){function g(e){let t=[u.User,u.Assistant],n=[`你好！这是一条简短的消息。`,"这是一段比较长的文本内容，用来展示虚拟列表中不同高度的气泡是如何被正确测量的。`虚拟列表`只渲染可视区域内的元素，大幅提升渲染性能。",`## Markdown 标题

- 列表项 1
- 列表项 2
- 列表项 3

> 引用块：虚拟列表让你的聊天界面更流畅！`,'```javascript\n// 代码块示例\nconst list = Array.from({ length: 10000 }, (_, i) => ({\n  id: i,\n  role: i % 2 === 0 ? "user" : "assistant",\n  content: `消息 #${i}`\n}))\n```',`只是一个表情 😄`,`| 特性 | 说明 |
|------|------|
| 虚拟列表 | 只渲染可视项 |
| 动态高度 | ResizeObserver 测量 |
| 二分查找 | O(log n) 定位 |`,`虚拟列表通过只渲染可视区域内的 DOM 节点，

有效降低了内存占用和重排开销。

对于成千上万条消息的聊天场景，

性能提升非常明显。`];return Array.from({length:e},(e,r)=>{let i=t[r%2];return{role:i,content:n[r%n.length],key:`virt_msg_${r}`,templateType:`VkMarkdown`,placement:i===u.User?`end`:`start`,avatar:i===u.User?`https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png`:`https://avatars.githubusercontent.com/u/76239030?v=4`,avatarSize:`32px`}})}let _=r(1e3),v=r(g(_.value)),y=r(500),b=r();function x(){v.value=g(_.value)}function S(){b.value?.scrollToBubble(y.value)}return(e,r)=>(n(),a(`div`,f,[i(`div`,p,[r[3]||=i(`span`,{class:`text-sm text-gray-600`},`消息数量：`,-1),o(i(`select`,{"onUpdate:modelValue":r[0]||=e=>_.value=e,class:`px-2 py-1 border rounded text-sm`,onChange:x},[...r[2]||=[i(`option`,{value:100},`100 条`,-1),i(`option`,{value:500},`500 条`,-1),i(`option`,{value:1e3},`1000 条`,-1),i(`option`,{value:5e3},`5000 条`,-1),i(`option`,{value:1e4},`10000 条`,-1)]],544),[[c,_.value]]),r[4]||=i(`span`,{class:`text-xs text-gray-400`},` 开启虚拟列表后，DOM 中仅渲染可视区域 + 缓冲区约 20~30 个节点 `,-1),r[5]||=i(`span`,{class:`flex-1`},null,-1),r[6]||=i(`span`,{class:`text-sm text-gray-600`},`跳转到第`,-1),o(i(`input`,{"onUpdate:modelValue":r[1]||=e=>y.value=e,type:`number`,max:_.value-1,min:`0`,class:`w-20 px-2 py-1 border rounded text-sm`},null,8,m),[[l,y.value,void 0,{number:!0}]]),r[7]||=i(`span`,{class:`text-sm text-gray-600`},`条`,-1),i(`button`,{class:`px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600`,onClick:S},` 跳转 `)]),i(`div`,h,[s(t(d),{ref_key:`bubbleListRef`,ref:b,items:v.value,virtual:!0},null,8,[`items`])])]))}});export{g as default};