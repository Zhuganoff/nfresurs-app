'use strict';
const names={all:'Все направления',oil:'Нефтепродукты',scrap:'Металлолом',pipe:'Трубы',valve:'Задвижки',cable:'Кабели'};
const products=[
{id:'pipe',title:'Труба стальная б/у, 219 мм',price:'от 52 000 ₽ / т',region:'Омская область',volume:'58 т',description:'Стальные трубы для повторного использования. Размеры, состояние и документы согласовываются с продавцом.'},
{id:'scrap',title:'Металлолом промышленный',price:'от 22 000 ₽ / т',region:'Свердловская обл.',volume:'18 т',description:'Промышленный металлолом. Состав партии, засорённость и порядок погрузки уточняются перед покупкой.'},
{id:'oil',title:'Масло отработанное',price:'от 18 000 ₽ / т',region:'Самарская область',volume:'12 т',description:'Отработанное масло в складской таре. Состав, паспорт и условия передачи требуют отдельного согласования.'},
{id:'valve',title:'Задвижка фланцевая Ду 150',price:'от 14 500 ₽ / шт.',region:'Пермский край',volume:'8 шт.',description:'Партия фланцевых задвижек. Комплектность, рабочие параметры и техническую документацию необходимо уточнять.'},
{id:'cable',title:'Кабель силовой медный',price:'от 420 ₽ / м',region:'Челябинская обл.',volume:'650 м',description:'Силовой кабель на барабане. Марка, сечение жил и фактическая длина подтверждаются документами продавца.'}
];
let mode='goods',category='all';
const catalog=document.querySelector('#catalog'),search=document.querySelector('#search'),modal=document.querySelector('#modal'),content=document.querySelector('#modal-content');
const favorites=new Set();
document.querySelector('#categories').innerHTML=Object.entries(names).map(([id,name])=>`<button class="category" data-category="${id}" aria-pressed="${id==='all'}">${name}</button>`).join('');
function render(){
const query=search.value.trim().toLocaleLowerCase('ru');
const items=products.filter(p=>(category==='all'||p.id===category)&&`${p.title} ${p.region} ${names[p.id]}`.toLocaleLowerCase('ru').includes(query));
document.querySelector('#results').textContent=`Показано: ${items.length} из ${products.length}`;
catalog.innerHTML=items.length?items.map(p=>`<article class="product"><button class="product-open" data-product="${p.id}" aria-label="Открыть: ${p.title}"><img src="assets/${p.id}.webp" alt="${p.title}" loading="lazy"><div class="product-body"><h3>${p.title}</h3><span class="price">${p.price}</span><div class="product-meta"><span>${p.region}</span><span>${p.volume}</span></div>${mode==='tenders'?'<div class="product-meta">Город отгрузки: не указан</div>':''}<span class="seller-name">${mode==='goods'?'✓ Реквизиты проверены':'Торги по реализации'}<br><b>${mode==='goods'?'Компания · образец':'Внешняя площадка · пример'}</b></span></div></button><button class="favorite" data-favorite="${p.id}" aria-label="${favorites.has(p.id)?'Убрать из избранного':'Сохранить в избранное'}: ${p.title}" aria-pressed="${favorites.has(p.id)}">${favorites.has(p.id)?'♥':'♡'}</button></article>`).join(''):'<div class="empty"><h3>По этому запросу ничего не найдено</h3><p>Попробуйте другой товар или сбросьте фильтры.</p><button class="button outline" data-reset>Сбросить фильтры</button></div>';
document.querySelector('#catalog-note').textContent=mode==='goods'?'В профиле компании — сведения о проверке, рейтинг из внешних источников и отзывы нашего маркетплейса.':'Торги поступают с внешних площадок. Подробные условия — у первоисточника.';
}
function setMode(value,scroll=false){mode=value;document.querySelector('#catalog-section').hidden=false;document.querySelectorAll('[data-tab]').forEach(b=>{const on=b.dataset.tab===mode;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});catalog.setAttribute('aria-labelledby',`${mode}-tab`);render();if(scroll)document.querySelector('#catalog-section').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();document.body.classList.add('modal-open')}
function profile(){show('<p class="eyebrow">Демонстрационный профиль</p><h2>Промышленная компания</h2><p class="demo-note">Компания вымышленная. Здесь показана структура будущего профиля.</p><h3>Что видит покупатель</h3><ul><li><strong>Реквизиты:</strong> наименование, ИНН, статус организации, дата и источник проверки.</li><li><strong>Представитель:</strong> подтверждённая связь с компанией и основание полномочий.</li><li><strong>Товары:</strong> объявления продавца, характеристики, документы и актуальность предложения.</li><li><strong>Внешний рейтинг компании:</strong> оценки из открытых интернет-источников, ссылки на них и даты обновления. При отсутствии сведений — «Нет данных».</li><li><strong>Отзывы маркетплейса:</strong> отдельно от внешних оценок — подтверждённое взаимодействие и открытые ответы продавца.</li></ul><p>Статусы показываются по отдельности. Проверка реквизитов сама по себе не означает проверку наличия или качества товара.</p>')}
document.addEventListener('click',event=>{
const b=event.target.closest('button');if(!b)return;
if(b.dataset.planPreview){const plan={'1':['1 месяц','1 299 ₽'],'3':['3 месяца','2 997 ₽'],'6':['6 месяцев','4 194 ₽']}[b.dataset.planPreview];if(plan)show(`<p class="eyebrow">ПОДПИСКА · ОБРАЗЕЦ</p><h2>${plan[0]} — ${plan[1]}</h2><p>Полная стоимость за выбранный период. Первые 3 дня — бесплатно.</p><p class="demo-note">Это предварительный просмотр тарифа. Оплата здесь не подключена. Оформление подписки доступно в действующем приложении.</p><a class="button" href="https://t.me/nfresursbot" target="_blank" rel="noopener">Открыть приложение в Telegram</a>`);}
if(b.hasAttribute('data-hide-catalog')){document.querySelector('#catalog-section').hidden=true;document.querySelector('#offers').scrollIntoView()}
if(b.dataset.direction){category=b.dataset.direction;search.value='';document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.category===category)));setMode('goods',true)}
if(b.hasAttribute('data-preview-tender'))mode='tenders';
else if(b.classList.contains('featured-product'))mode='goods';
if(b.dataset.mode){setMode(b.dataset.mode,true)}
if(b.dataset.tab){setMode(b.dataset.tab)}
if(b.dataset.category){category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}
if(b.dataset.product){const p=products.find(x=>x.id===b.dataset.product);show(`<p class="eyebrow">${mode==='goods'?'Прямое предложение':'Торги по реализации'} · образец</p><h2>${p.title}</h2><img src="assets/${p.id}.webp" alt="${p.title}"><span class="price">${p.price}</span><p>${p.region} · ${p.volume}</p>${mode==='tenders'||b.hasAttribute('data-preview-tender')?'<p>Город отгрузки: не указан</p>':''}<p>${p.description}</p><p class="demo-note">Демонстрационное предложение. Товар и цена приведены для примера, связаться с вымышленным продавцом нельзя.</p>${mode==='goods'?'<button class="button outline" data-profile>Профиль продавца</button>':'<p>В рабочем приложении здесь будет переход к условиям торгов на площадке-источнике.</p>'}`)}
if(b.dataset.favorite){const id=b.dataset.favorite;favorites.has(id)?favorites.delete(id):favorites.add(id);render();catalog.querySelector(`[data-favorite="${id}"]`).focus()}
if(b.hasAttribute('data-reset')){search.value='';category='all';document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.category==='all')));render();search.focus()}
if(b.hasAttribute('data-profile')){profile()}
if(b.hasAttribute('data-seller'))show('<p class="eyebrow">Будущий раздел маркетплейса</p><h2>Как стать продавцом</h2><ol><li><strong>Указать компанию или ИП.</strong> Реквизиты и контакт представителя.</li><li><strong>Подтвердить связь с организацией.</strong> Проверить полномочия представителя.</li><li><strong>Подготовить объявление.</strong> Фото, характеристики, объём, местонахождение и документы.</li><li><strong>Пройти модерацию.</strong> После проверки объявление становится доступно покупателям.</li></ol><p class="demo-note">Это предлагаемый сценарий. Приём заявок на проверку компании в данном превью не подключён.</p><a class="button" href="https://t.me/nfresursbot" target="_blank" rel="noopener">Открыть действующее приложение</a>');
if(b.hasAttribute('data-rating-info'))show('<p class="eyebrow">Будущая возможность маркетплейса</p><h2>Рейтинг компании из внешних источников</h2><p>В профиле продавца покажем оценки его компании из открытых источников в интернете. Для каждой оценки — название источника, ссылка, исходная шкала, число отзывов, если оно доступно, и дата обновления.</p><p>Перед публикацией нужно сопоставить организацию: ИНН, название и адрес. Одного совпадения названия недостаточно. Оценки разных сервисов не смешиваются в одну цифру и не заменяют отзывы нашего маркетплейса.</p><p>Если достоверных данных нет, показываем «Нет данных». Конкретные источники и способ получения сведений предстоит согласовать.</p><p class="demo-note">В этом образце внешние рейтинги не подключены, реальные оценки компаний не загружались.</p>');
if(b.hasAttribute('data-review-rules'))show('<p class="eyebrow">Предложение для обсуждения</p><h2>Оценку нужно подтвердить</h2><ol><li>Автор указывает предложение и прикладывает документы или переписку, подтверждающие взаимодействие.</li><li>Модерация проверяет связь автора с событием и основания отзыва. Эти правила действуют для любых оценок.</li><li>Предоплата, отказ от поставки или срыв договорённостей тоже могут стать основанием для отзыва. Завершённая покупка через сервис не обязательна.</li><li>Продавец получает право на публичный ответ и обжалование. Его согласие для публикации отрицательной оценки не требуется.</li><li>Персональные и коммерчески чувствительные сведения из доказательств не публикуются в открытом отзыве.</li></ol><p class="demo-note">Порядок подтверждения, сроки рассмотрения и расчёт рейтинга ещё предстоит согласовать.</p>');
if(b.dataset.check){const copy={company:['Реквизиты компании','В профиле предлагается показывать наименование, ИНН, статус организации, дату проверки и источник сведений.'],person:['Представитель компании','Проверка должна подтверждать связь человека с организацией и его полномочия. Самого совпадения имени или телефона недостаточно.'],stock:['Наличие товара','Проверка реквизитов не подтверждает наличие товара. Для конкретного предложения отдельно запрашиваются актуальные фото, документы и возможность осмотра.']}[b.dataset.check];show(`<p class="eyebrow">Предлагаемая проверка</p><h2>${copy[0]}</h2><p>${copy[1]}</p><p class="demo-note">На странице показан образец статуса, проверка реальной компании не проводилась.</p>`)}
if(b.classList.contains('close'))modal.close();
});
modal.addEventListener('close',()=>document.body.classList.remove('modal-open'));
modal.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()});
search.addEventListener('input',render);
document.querySelector('.segmented').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();setMode(e.key==='Home'?'goods':e.key==='End'?'tenders':mode==='goods'?'tenders':'goods');document.querySelector(`[data-tab="${mode}"]`).focus()}});
render();

// §2 (green18): тарифные CTA запоминают выбранный срок (1/3/6) в localStorage
// до перехода в регистрацию, чтобы приложение могло предвыбрать план.
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[data-plan]');
 if(a){try{localStorage.setItem('planChoice',a.getAttribute('data-plan'));}catch(_){}}
},true);

// Gentle progressive enhancement: all content stays visible without animation support.
const platformRows=[['ТЭК-Торг','B2B-Center','Сбербанк-АСТ','ЭТП ГПБ','OnlineContract','Bidzaar','isource Reserve','Фабрикант','ЗаказРФ'],['Tender.Pro','lot-online (РАД)','ЭТП РЭО','Интер РАО','Роснефть','Славнефть','АЛРОСА','Эн+','ГИС Торги']];
const platformIcons={"ТЭК-Торг":"tektorg.png","B2B-Center":"b2b.png","Сбербанк-АСТ":"sberast.png","ЭТП ГПБ":"etpgpb.png","OnlineContract":"onlinecontract.png","Bidzaar":"bidzaar.png","isource Reserve":"isource.png","Фабрикант":"fabrikant.png","ЗаказРФ":"zakazrf.png","Tender.Pro":"tenderpro.png","lot-online (РАД)":"lotonline.png","ЭТП РЭО":"reo.png","Интер РАО":"interrao.png","Роснефть":"rosneft.png","Славнефть":"slavneft.png","АЛРОСА":"alrosa.png","Эн+":"enplus.svg"};
const platformChip=name=>`<span class="platform-name"><span class="platform-icon ${name==='Эн+'?'enplus-icon':''}">${platformIcons[name]?`<img src="assets/platforms/${platformIcons[name]}" alt="" width="28" height="28">`:'<span class="platform-initials" title="Буквенное обозначение источника">ГТ</span>'}</span><span>${name}</span></span>`;
// §3: на телефоне — одна компактная полоса со всем перечнем источников; на десктопе — две строки.
const platformNarrow=window.matchMedia('(max-width:760px)').matches;
// §3 (green18): один ряд со всеми источниками и на телефоне, и на десктопе —
// обе прежние дорожки собраны в единый список (18 источников, дублей нет);
// вторая группа aria-hidden — визуальная копия только для бесшовной анимации.
const chipsAll=platformRows.flat().map(platformChip).join('');
const oneRowClass=platformNarrow?'m-one-row':'d-one-row';
document.querySelector('#platform-rows').innerHTML=`<div class="platform-window ${oneRowClass}"><div class="platform-track row-0"><div class="platform-group">${chipsAll}</div><div class="platform-group" aria-hidden="true">${chipsAll}</div></div></div>`;
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const motionToggle=document.querySelector('#motion-toggle');
motionToggle.addEventListener('click',()=>{
 const paused=motionToggle.getAttribute('aria-pressed')!=='true';
 motionToggle.setAttribute('aria-pressed',String(paused));
 motionToggle.textContent=paused?'Продолжить движение':'Приостановить движение';
 document.querySelector('.platforms').classList.toggle('is-paused',paused);
});
if('IntersectionObserver' in window && !motionPreference.matches){
 const revealObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   if(!motionPreference.matches){entry.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'});}
   revealObserver.unobserve(entry.target);
  }
 },{threshold:.12});
 document.querySelectorAll('.service-story,.entry-card,.directions-title,.direction-grid>button,.verification-section,.reference-reviews,.reference-seller').forEach(el=>revealObserver.observe(el));
 motionPreference.addEventListener('change',event=>{if(event.matches){document.getAnimations().filter(animation=>Number.isFinite(animation.effect.getComputedTiming().endTime)).forEach(animation=>animation.finish());revealObserver.disconnect();}});
}

// All five review examples are fictional and labelled in the visible card.
const reviewExamples=[
 {category:'Нефтепродукты',title:'Отработанное масло',stars:5,body:'До покупки получили анализ состава и фотографии партии. Объём при отгрузке совпал с документами, машину загрузили в согласованное время. Условия забора обсудили заранее.',reply:'Спасибо за обратную связь. Рады, что документы помогли оценить партию. Будем рады дальнейшему сотрудничеству.'},
 {category:'Металлолом',title:'Промышленный металлолом',stars:5,body:'Осмотрели партию на площадке, согласовали состав и порядок взвешивания. При погрузке всё соответствовало договорённостям. Весовые документы передали вместе с закрывающими.',reply:'Благодарим за отзыв. Для нас важно заранее согласовать состав партии и организовать погрузку без задержек.'},
 {category:'Трубы',title:'Стальные трубы б/у',stars:4,body:'Диаметр, длина и состояние труб соответствовали описанию. Перед оплатой получили дополнительные фотографии. Погрузку перенесли на следующий день, об изменении продавец предупредил.',reply:'Спасибо за замечание. Погрузка задержалась из-за занятости техники. Новое время согласовали с вами и подготовили партию к приезду машины.'},
 {category:'Задвижки',title:'Фланцевые задвижки',stars:5,body:'Приобрели партию задвижек. Маркировка, комплектность и состояние соответствовали описанию. Документы получили до оплаты, отгрузка прошла по согласованному графику.',reply:'Благодарим за сделку и обратную связь. Рады, что партия подошла под вашу задачу и всё прошло по плану.'},
 {category:'Кабели',title:'Силовой кабель на барабанах',stars:5,body:'Продавец прислал фотографии маркировки и документы на кабель. Сечение и длину согласовали до покупки. Барабаны подготовили к перевозке, при получении замечаний не было.',reply:'Спасибо за отзыв. Маркировку и длину проверяем при подготовке партии. Рады, что кабель доставили без повреждений.'}
];
const reviewSection=document.querySelector('#reviews');
const reviewSwitcher=document.querySelector('.review-switcher');
const reviewPause=document.querySelector('#review-pause');
let currentReview=0,reviewTimer=null,reviewVisible=false,reviewPaused=motionPreference.matches;
reviewSwitcher.innerHTML=reviewExamples.map((item,index)=>`<button type="button" data-review-index="${index}" aria-pressed="${index===0}">${item.category}</button>`).join('');
const reviewLiquid=document.querySelector('.review-liquid');
const reviewCard=reviewLiquid.querySelector('.review-strip');
let reviewInitialized=false,reviewFlowTimer=null;
function clearReviewFlow(){
 clearTimeout(reviewFlowTimer);
 reviewCard.getAnimations().forEach(animation=>animation.cancel());
 reviewLiquid.querySelector('.review-ghost')?.remove();
 reviewLiquid.classList.remove('is-flowing');
}
function showReview(index,announce=false){
 const next=(index+reviewExamples.length)%reviewExamples.length;
 if(reviewInitialized && next===currentReview)return;
 clearReviewFlow();
 const flowing=reviewInitialized&&!motionPreference.matches;
 let outgoing=null;
 if(flowing){
  outgoing=reviewCard.cloneNode(true);
  outgoing.classList.add('review-ghost');
  outgoing.setAttribute('aria-hidden','true');
  outgoing.inert=true;
  outgoing.querySelectorAll('[id]').forEach(element=>element.removeAttribute('id'));
  reviewLiquid.append(outgoing);
 }
 currentReview=next;
 const item=reviewExamples[currentReview];
 document.querySelector('#review-category').textContent=item.category;
 document.querySelector('#review-title').textContent=item.title;
 document.querySelector('#review-body').textContent=item.body;
 document.querySelector('#review-reply').textContent=item.reply;
 document.querySelector('#review-stars').textContent='★'.repeat(item.stars)+'☆'.repeat(5-item.stars);
 document.querySelector('#review-stars').setAttribute('aria-label',`${item.stars} из 5 звёзд`);
 document.querySelector('#review-rating').textContent=`${item.stars},0`;
 document.querySelector('#review-position').textContent=`${currentReview+1} / ${reviewExamples.length}`;
 reviewSwitcher.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===currentReview)));
 if(announce)document.querySelector('#review-announcement').textContent=`${item.category}, отзыв ${currentReview+1} из ${reviewExamples.length}`;
 if(flowing){
  void reviewLiquid.offsetWidth;
  reviewLiquid.classList.add('is-flowing');
  const timing={duration:1450,easing:'cubic-bezier(.22,.7,.18,1)',fill:'both'};
  outgoing.animate([{opacity:1,filter:'blur(0px)',transform:'translateX(0) scale(1)'},{opacity:0,filter:'blur(10px)',transform:'translateX(-22px) scale(.985)'}],timing);
  reviewCard.animate([{opacity:0,filter:'blur(10px)',transform:'translateX(25px) scale(1.015)'},{opacity:0,offset:.13,filter:'blur(8px)',transform:'translateX(18px) scale(1.01)'},{opacity:1,filter:'blur(0px)',transform:'translateX(0) scale(1)'}],timing);
  reviewFlowTimer=setTimeout(clearReviewFlow,1500);
 }
 reviewInitialized=true;
}
function scheduleReview(){
 clearTimeout(reviewTimer);
 reviewTimer=null;
 if(reviewPaused||!reviewVisible||document.hidden||reviewSection.contains(document.activeElement))return;
 reviewTimer=setTimeout(()=>{showReview(currentReview+1);scheduleReview();},3000);
}
function syncReviewPause(){
 reviewPause.setAttribute('aria-pressed',String(reviewPaused));
 reviewPause.textContent=reviewPaused?'Продолжить':'Пауза';
 scheduleReview();
}
reviewSwitcher.addEventListener('click',event=>{
 const button=event.target.closest('[data-review-index]');
 if(button){showReview(Number(button.dataset.reviewIndex),true);scheduleReview();}
});
document.querySelector('#review-prev').addEventListener('click',()=>{showReview(currentReview-1,true);scheduleReview();});
document.querySelector('#review-next').addEventListener('click',()=>{showReview(currentReview+1,true);scheduleReview();});
reviewPause.addEventListener('click',()=>{reviewPaused=!reviewPaused;syncReviewPause();});
reviewSection.addEventListener('focusin',scheduleReview);
reviewSection.addEventListener('focusout',()=>setTimeout(scheduleReview,0));
document.addEventListener('visibilitychange',scheduleReview);
motionPreference.addEventListener('change',event=>{reviewPaused=event.matches;clearReviewFlow();syncReviewPause();});
if('IntersectionObserver' in window){
 const reviewObserver=new IntersectionObserver(entries=>{reviewVisible=entries[0].isIntersecting;scheduleReview();},{threshold:.25});
 reviewObserver.observe(reviewSection);
}else{reviewVisible=true;}
showReview(0);
syncReviewPause();

// Ползунок-пример убран (сверка 09.12): на лендинге оценка — статичный пример 4,8/5.
// Блок сохранён с guard'ом на случай возврата ползунка в другой сборке.
const ratingExample=document.querySelector('#rating-example');
if(ratingExample){
 const updateRatingGauge=function(){
  const value=Number(ratingExample.value),ratio=(value-1)/4,hue=8+ratio*136;
  const formatted=value.toFixed(1).replace('.',',');
  const gauge=document.querySelector('.rating-gauge');
  if(!gauge)return;
  const needle=gauge.querySelector('.gauge-needle'); if(needle)needle.style.transform='rotate('+(-90+ratio*180)+'deg)';
  const gs=gauge.querySelector('#rating-start'); if(gs)gs.setAttribute('stop-color','hsl('+Math.max(0,hue-16)+' 60% 56%)');
  const ge=gauge.querySelector('#rating-end'); if(ge)ge.setAttribute('stop-color','hsl('+(hue+10)+' 52% 37%)');
  const gv=gauge.querySelector('.gauge-value'); if(gv)gv.textContent=formatted;
  gauge.setAttribute('aria-label','Пример рейтинга: '+formatted+' из 5');
  ratingExample.setAttribute('aria-valuetext',formatted+' из 5');
  const ro=document.querySelector('#rating-output'); if(ro)ro.textContent=formatted+' / 5';
  const rd=document.querySelector('.rating-demo'); if(rd)rd.style.setProperty('--rating-hue',String(hue));
 };
 ratingExample.addEventListener('input',updateRatingGauge);
 updateRatingGauge();
}
