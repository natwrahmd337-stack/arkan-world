(function(){
'use strict';
const script=document.currentScript;
if(!script||document.querySelector('.arkan-portal-header'))return;
const title=script.dataset.title||'أركان العالم';
const removeSelectors=(script.dataset.remove||'').split(',').map(s=>s.trim()).filter(Boolean);
const preserveSelector=script.dataset.preserve||'';
const mount=document.querySelector(script.dataset.mount||'body');
if(!mount)return;
const preserved=[];
if(preserveSelector){
  removeSelectors.forEach(selector=>document.querySelectorAll(selector).forEach(node=>{
    node.querySelectorAll(preserveSelector).forEach(el=>preserved.push(el));
  }));
}
const header=document.createElement('header');
header.className='arkan-portal-header';
const back=document.createElement('button');
back.type='button';back.className='arkan-portal-back';
back.innerHTML='<span class="arkan-arrow" aria-hidden="true">→</span><span>رجوع</span>';
back.addEventListener('click',()=>{if(window.history.length>1)window.history.back();else window.location.href='./index.html';});
const logo=document.createElement('div');logo.className='arkan-portal-logo';
const img=document.createElement('img');img.src='./assets/arkan-logo-transparent.png.png';img.alt='أركان العالم';logo.appendChild(img);
const heading=document.createElement('div');heading.className='arkan-portal-title';heading.textContent=title;
const left=document.createElement('div');left.className='arkan-portal-left';
const extra=document.createElement('div');extra.className='arkan-portal-extra';
preserved.forEach(el=>extra.appendChild(el));
left.append(heading,extra);
header.append(back,logo,left);
removeSelectors.forEach(selector=>document.querySelectorAll(selector).forEach(node=>node.remove()));
mount.insertBefore(header,mount.firstChild);
const link=document.createElement('link');link.rel='stylesheet';link.href='./assets/portal-header.css';document.head.appendChild(link);
})();