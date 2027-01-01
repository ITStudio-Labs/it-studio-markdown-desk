"use strict";
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function cells(s){return s.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());}
function renderMarkdown(raw){
 const lines=String(raw).replace(/\r\n?/g,"\n").split("\n"),out=[],outline=[];let i=0;
 while(i<lines.length){
   const line=lines[i];
   if(/^\s*```/.test(line)){let code=[];i++;while(i<lines.length&&!/^\s*```/.test(lines[i]))code.push(lines[i++]);if(i<lines.length)i++;out.push("<pre><code>"+esc(code.join("\n"))+"</code></pre>");continue;}
   const h=line.match(/^(#{1,6})\s+(.+)$/);
   if(h){const id="section-"+(outline.length+1),n=h[1].length;outline.push({id,text:h[2],level:n});out.push("<h"+n+' id="'+id+'">'+esc(h[2])+"</h"+n+">");i++;continue;}
   if(line.includes("|")&&i+1<lines.length&&cells(lines[i+1]).every(x=>/^:?-{3,}:?$/.test(x))&&cells(line).length===cells(lines[i+1]).length){
      const head=cells(line);i+=2;out.push("<table><thead><tr>"+head.map(x=>"<th>"+esc(x)+"</th>").join("")+"</tr></thead><tbody>");
      while(i<lines.length&&lines[i].includes("|")&&cells(lines[i]).length===head.length)out.push("<tr>"+cells(lines[i++]).map(x=>"<td>"+esc(x)+"</td>").join("")+"</tr>");out.push("</tbody></table>");continue;
   }
   if(/^\s*[-*+]\s+/.test(line)){out.push("<ul>");while(i<lines.length&&/^\s*[-*+]\s+/.test(lines[i]))out.push("<li>"+esc(lines[i++].replace(/^\s*[-*+]\s+/,""))+"</li>");out.push("</ul>");continue;}
   if(!line.trim()){i++;continue;}
   out.push("<p>"+esc(line)+"</p>");i++;
 }
 return {html:out.join("\n"),outline};
}
function standalone(raw){return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Markdown document</title><style>body{max-width:820px;margin:32px auto;padding:16px;font:17px/1.6 system-ui;color:#17233a}pre{background:#edf2f7;padding:15px;overflow:auto}table{border-collapse:collapse}td,th{border:1px solid #aebaca;padding:8px}</style><main>'+renderMarkdown(raw).html+'</main></html>';}
if(typeof module!=="undefined")module.exports={esc,renderMarkdown,standalone};
if(typeof document!=="undefined"){
 const source=document.querySelector("#source"),read=document.querySelector("#read"),outline=document.querySelector("#outline"),status=document.querySelector("#status");
 source.value="# Project notes\n\nA local document, no uploads.\n\n## Checklist\n- Review code\n- Test locally\n\n## Data\n| Name | Status |\n| --- | --- |\n| Build | Ready |\n";
 function render(){if(source.value.length>500000){status.textContent="Document limit: 500,000 characters.";return false;}const r=renderMarkdown(source.value);read.innerHTML=r.html;outline.replaceChildren();for(const x of r.outline){const a=document.createElement("a");a.href="#"+x.id;a.textContent=x.text;outline.append(a);}status.textContent="Rendered locally.";return true;}
 document.querySelector("#render").addEventListener("click",render);
 document.querySelector("#file").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;if(f.size>500000){status.textContent="File limit: 500 KB.";return;}try{source.value=await f.text();render();}catch{status.textContent="Could not read file.";}});
 document.querySelector("#export").addEventListener("click",()=>{if(!render())return;const u=URL.createObjectURL(new Blob([standalone(source.value)],{type:"text/html"}));const a=document.createElement("a");a.href=u;a.download="markdown-document.html";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
 render();
}
