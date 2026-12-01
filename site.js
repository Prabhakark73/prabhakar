const navItems=[['Home','index.html'],['Academic','academic.html'],['Research','research.html'],['Publications','publications.html'],['Awards','awards.html'],['Contact','contact.html']];
const current=location.pathname.split('/').pop()||'index.html';
const header=`<header class="nav"><div class="wrap" style="display:flex;align-items:center;justify-content:space-between;width:100%"><a class="brand" href="index.html">Prabhakar <span>Kumar</span></a><button class="menu-btn" aria-label="Toggle navigation" onclick="document.querySelector('.navlinks').classList.toggle('open')">☰</button><nav class="navlinks">${navItems.map(([n,u])=>`<a class="${current===u?'active':''}" href="${u}">${n}</a>`).join('')}</nav></div></header>`;
const footer=`<footer class="footer wrap"><span>© ${new Date().getFullYear()} Prabhakar Kumar</span><span>Materials · Electrochemistry · Engineering</span></footer>`;
if(document.querySelector('#site-header')) document.querySelector('#site-header').innerHTML=header;
if(document.querySelector('#site-footer')) document.querySelector('#site-footer').innerHTML=footer;
