{
  const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
  const n=document.querySelector('nav'),c=n.querySelector('[aria-current]');
  if(c)n.scrollLeft=c.offsetLeft-n.offsetLeft-40;
  // The small demo and animation are only on the home page
  if($('doc')){
  const btn=all('.chips button'),cl=all('#doc p>*');
  const qa=[
    ['How long are parts covered?','Ten years from the date of installation.','Source: clause 4.1',0],
    ['How long do we have to file a claim?','30 days from finding the fault, in writing.','Source: clause 4.3',2],
    ['Is storm damage covered?','I can’t find that in this document. Please check with the manufacturer.','No source found',-1]
  ];
  btn.forEach((x,i)=>x.addEventListener('click',()=>{
    const [q,a,s,n]=qa[i];
    $('q').textContent=q;$('a').textContent=a;$('src').textContent=s;
    btn.forEach((y,j)=>y.setAttribute('aria-pressed',j===i));
    cl.forEach((c,j)=>{const m=document.createElement(j===n?'mark':'span');m.textContent=c.textContent;c.replaceWith(m);cl[j]=m});
  }));
  $('play').addEventListener('click',e=>{e.target.textContent=$('filmbox').classList.toggle('paused')?'Play':'Pause'});
  }
  const b=$('copy');
  if(b)b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText('geetabhimsenmaharana@gmail.com');b.textContent='Copied'}
    catch{b.textContent='Select the address above'}
    setTimeout(()=>b.textContent='Copy email',2500);
  });
}
