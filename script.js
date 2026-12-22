const menuButton=document.querySelector('#menu-toggle');const nav=document.querySelector('#nav');if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');menuButton.innerHTML=open?'<i class="bx bx-x"></i>':'<i class="bx bx-menu"></i>';});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');menuButton.innerHTML='<i class="bx bx-menu"></i>';}));}const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
/* Keep long-form sections easy to scan on phones */
const compactMobileText=()=>{
  if(window.innerWidth>680)return;
  document.querySelectorAll('.project-info>p,.ai-card p,.about-copy>p:not(.about-lead)').forEach((paragraph)=>{
    if(paragraph.dataset.mobileReady)return;
    paragraph.dataset.mobileReady='true';
    paragraph.classList.add('mobile-clamped');
    const toggle=document.createElement('button');
    toggle.type='button';toggle.className='mobile-expand';toggle.textContent='Read more +';
    toggle.setAttribute('aria-expanded','false');
    toggle.addEventListener('click',()=>{
      const expanded=paragraph.classList.toggle('expanded');
      toggle.textContent=expanded?'Show less −':'Read more +';
      toggle.setAttribute('aria-expanded',String(expanded));
    });
    paragraph.insertAdjacentElement('afterend',toggle);
  });
};
compactMobileText();
window.addEventListener('resize',compactMobileText);
