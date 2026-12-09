const selectedSlogan=document.querySelector('.equal-slogan');
function fitSelectedSlogan(){
 const lines=[...selectedSlogan.querySelectorAll('.slogan-line>span')];
 const base=parseFloat(getComputedStyle(selectedSlogan).fontSize);
 lines.forEach(n=>{n.style.transform='none';n.style.fontSize=base+'px';});
 const widths=lines.map(n=>n.getBoundingClientRect().width);
 const target=Math.min(selectedSlogan.clientWidth,Math.max(...widths));
 lines.forEach((n,i)=>{if(widths[i])n.style.fontSize=(base*target/widths[i])+'px';});
 for(let pass=0;pass<3;pass++)lines.forEach(n=>{const width=n.getBoundingClientRect().width;if(width)n.style.fontSize=(parseFloat(n.style.fontSize)*target/width)+'px';});
}
new ResizeObserver(fitSelectedSlogan).observe(selectedSlogan);
document.fonts.ready.then(fitSelectedSlogan);fitSelectedSlogan();
