/* Subtle section reveals. Content remains visible if scripting is unavailable. */
(()=>{
  const root=document.querySelector('.terrascope-site');
  if(!root||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){if(entry.isIntersecting){entry.target.classList.remove('ms-pending');observer.unobserve(entry.target)}}
  },{threshold:0.07});
  for(const element of root.querySelectorAll('.ms-capability,.ms-principles article,.ms-source-section,.ms-about-grid,.ms-final')){
    element.classList.add('ms-reveal','ms-pending');observer.observe(element);
  }
})();
