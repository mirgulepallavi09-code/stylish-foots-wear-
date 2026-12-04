let bagCount=0;
const countEl=document.getElementById('count');
document.querySelectorAll('.add').forEach(btn=>btn.addEventListener('click',()=>{
 bagCount++;countEl.textContent=bagCount;btn.innerHTML='Added to bag <span>✓</span>';
 setTimeout(()=>btn.innerHTML='Add to bag <span>＋</span>',1200);
}));
document.querySelectorAll('.wish').forEach(btn=>btn.addEventListener('click',()=>{
 btn.textContent=btn.textContent==='♡'?'♥':'♡';btn.style.color=btn.textContent==='♥'?'#b36f67':'';
}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelector('.filter.active')?.classList.remove('active');btn.classList.add('active');
 const type=btn.dataset.filter;
 document.querySelectorAll('.card').forEach(card=>card.style.display=type==='all'||card.dataset.type===type?'':'none');
}));
const collectionPanels=Array.from(document.querySelectorAll('.men-collection,.women-collection,.kids-collection'));
const setVisibleCollection=selectedPanel=>{
 collectionPanels.forEach(panel=>panel.hidden=panel!==selectedPanel);
};
const openCollection=type=>{
 const panel=document.getElementById(`${type}-collection`);
 if(!panel)return;
 setVisibleCollection(panel);
 document.body.dataset.view='details';
 document.getElementById('nav').classList.remove('open');
 panel.scrollIntoView({behavior:'instant',block:'start'});
};
const showCollectionDirectory=()=>{
 setVisibleCollection();
 document.body.dataset.view='home';
 document.getElementById('nav').classList.remove('open');
 document.getElementById('browse-collections').scrollIntoView({behavior:'instant',block:'start'});
};
const showHome=()=>{
 setVisibleCollection();
 document.body.dataset.view='home';
 document.getElementById('nav').classList.remove('open');
 window.scrollTo({top:0,behavior:'instant'});
};
setVisibleCollection();
const homeSlider=document.getElementById('home-slider');
if(homeSlider){
 const slides=Array.from(homeSlider.querySelectorAll('[data-hero-slide]'));
 const pickers=Array.from(homeSlider.querySelectorAll('[data-slide-to]'));
 const status=homeSlider.querySelector('[data-slide-status]');
 if(slides.length&&status){
  let activeSlide=0;
  const showSlide=index=>{
   activeSlide=(index+slides.length)%slides.length;
   slides.forEach((slide,i)=>{
    slide.hidden=i!==activeSlide;
    slide.setAttribute('aria-label',`${i+1} of ${slides.length}`);
   });
   pickers.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===activeSlide)));
   status.textContent=`${String(activeSlide+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  };
  homeSlider.querySelector('[data-slide-prev]').addEventListener('click',()=>showSlide(activeSlide-1));
  homeSlider.querySelector('[data-slide-next]').addEventListener('click',()=>showSlide(activeSlide+1));
  pickers.forEach(button=>button.addEventListener('click',()=>showSlide(Number(button.dataset.slideTo))));
  showSlide(activeSlide);
 }
}
document.querySelectorAll('[data-nav-filter]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();
 openCollection(link.dataset.navFilter);
}));
document.querySelectorAll('[data-open-collections]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();
 showCollectionDirectory();
}));
document.querySelectorAll('[data-back-collections]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();
 showCollectionDirectory();
}));
document.querySelectorAll('[data-home]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();
 showHome();
}));
document.getElementById('menu').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.getElementById('newsletter').addEventListener('submit',e=>{
 e.preventDefault();document.getElementById('message').textContent='You’re on the list. Stay cozy! ✳';e.target.reset();
});