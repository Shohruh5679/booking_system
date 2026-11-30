const venues = [
  {id:'terrassa',name:'Terrassa Cafe & Restaurant',category:'restaurant',area:'Ichan Qalʼa, Boyaqchilar ko‘chasi yaqinida',description:'Tarixiy shahar manzarasi tomon ochilgan terrasa va Xorazm taomlari.',image:'city',source:'All Uzbekistan',sourceUrl:'https://alluzbekistan.com/restoranlar',map:'https://www.google.com/maps/search/?api=1&query=Terrassa+Cafe+Restaurant+Khiva',tags:['Terrasa','Milliy taomlar']},
  {id:'mirza',name:'Mirza Boshi Tea House',category:'teahouse',area:'Pahlavon Mahmud ko‘chasi, 1',description:'Ichan Qalʼa ichida milliy taomlar va choy uchun an’anaviy maskan.',image:'food',phone:'+998919125868',hours:'Har kuni 10:00–22:00',source:'All Uzbekistan',sourceUrl:'https://alluzbekistan.com/restoranlar/mirza-boshi-tea-house-xiva',map:'https://www.google.com/maps/search/?api=1&query=Mirza+Boshi+Tea+House+Khiva',tags:['Milliy taomlar','Ichan Qalʼa']},
  {id:'arxi',name:'Arxi Terrassa',category:'restaurant',area:'Ichan Qalʼa, Zargarlar ko‘chasi yaqinida',description:'Tarixiy markazdagi terrasa va mahalliy taomlar.',image:'city',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=Arxi+Terrassa+Khiva',tags:['Terrasa','Milliy taomlar']},
  {id:'khiva-moon',name:'Khiva Moon',category:'restaurant',area:'A. Xalfa ko‘chasi yaqinida',description:'Hovli muhiti va Xorazm taomlarini xush ko‘radiganlar uchun.',image:'food',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=Khiva+Moon+Restaurant',tags:['Hovli','Milliy taomlar']},
  {id:'sultan',name:'Sultan',category:'restaurant',area:'Islom Xo‘ja ko‘chasi yaqinida',description:'Ichan Qalʼa atrofidagi o‘zbek va Xorazm oshxonasi.',image:'food',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=Sultan+Restaurant+Khiva',tags:['Milliy taomlar','Markaz']},
  {id:'zarafshon',name:'Zarafshon',category:'restaurant',area:'Buxoro ko‘chasi yaqinida',description:'Tarixiy muhitdagi Xorazm taomlari va osoyishta kechki ovqat.',image:'city',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=Zarafshon+Restaurant+Khiva',tags:['Milliy taomlar','Tarixiy muhit']},
  {id:'bir-gumbaz',name:'Bir Gumbaz Tea House',category:'teahouse',area:'Ichan Qalʼa, Kalta Minor yaqinida',description:'Kalta Minor yaqinidagi choyxona va milliy dasturxon.',image:'food',source:'All Uzbekistan',sourceUrl:'https://alluzbekistan.com/restoranlar',map:'https://www.google.com/maps/search/?api=1&query=Bir+Gumbaz+Tea+House+Khiva',tags:['Choy','Ichan Qalʼa']},
  {id:'ayvon',name:'Ayvon by Zarafshon',category:'restaurant',area:'Islom Xo‘ja ko‘chasi yaqinida',description:'Xiva markazidagi bezakli ayvon va dam olish muhiti.',image:'city',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=Ayvon+by+Zarafshon+Khiva',tags:['Ayvon','Markaz']},
  {id:'aim',name:'AIM Coffee',category:'cafe',area:'Rahmon Ollobergenov ko‘chasi yaqinida',description:'Kofe ichish va suhbat uchun zamonaviy kafe.',image:'food',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=AIM+Coffee+Khiva',tags:['Kofe','Uchrashuv']},
  {id:'real-pizza',name:'Real Pizza',category:'cafe',area:'Zargarlar ko‘chasi yaqinida',description:'Pitsa va yengil taomlar uchun kafe.',image:'food',phone:'+998914264447',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=Real+Pizza+Khiva',tags:['Pitsa','Kafe']},
  {id:'ata',name:'Ata Gamburg',category:'cafe',area:'Najmiddin Kubro ko‘chasi',description:'Tezkor ovqat va do‘stlar bilan uchrashuv uchun joy.',image:'food',phone:'+998914284401',source:'UzbekAI',sourceUrl:'https://uzbekai.com/biznes/xorazm-xiva/food.html',map:'https://www.google.com/maps/search/?api=1&query=Ata+Gamburg+Khiva',tags:['Fast food','Uchrashuv']},
  {id:'tapas',name:'Tapas Restaurant',category:'restaurant',area:'Ichan Qalʼa, Kalta Minor yaqinida',description:'Tarixiy markazdagi terrasa restorani.',image:'city',source:'All Uzbekistan',sourceUrl:'https://alluzbekistan.com/restoranlar',map:'https://www.google.com/maps/search/?api=1&query=Tapas+Restaurant+Khiva',tags:['Terrasa','Markaz']},
  {id:'dacha-1',name:'Bog‘ hovlisi · namuna',category:'dacha',area:'Xiva atrofi · demo manzil',description:'Oila va do‘stlar bilan dam olish uchun dacha turining demo kartasi.',image:'dacha',demo:true,tags:['Hovli','Oila uchun']},
  {id:'dacha-2',name:'Sokin dacha · namuna',category:'dacha',area:'Xiva atrofi · demo manzil',description:'Yashil hovli va ochiq ayvon tasvirlangan namuna taklif.',image:'dacha',demo:true,tags:['Ayvon','Dam olish']}
];

const labels = {restaurant:'Restoran',cafe:'Kafe',teahouse:'Choyxona',dacha:'Dacha'};
const $ = selector => document.querySelector(selector);
const storage = {
  get(key,fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}},
  set(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
};
let favorites = storage.get('xivaFavorites',[]);
let bookings = storage.get('xivaBookings',[]);
let activeCategory = 'all';
let searchTerm = '';
let toastTimer;
const today = () => {const d=new Date();const local=new Date(d.getTime()-d.getTimezoneOffset()*60000);return local.toISOString().slice(0,10)};
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const niceDate = date => {try{return new Intl.DateTimeFormat('uz-UZ',{day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'))}catch{return date}};
const formatPrice = amount => new Intl.NumberFormat('uz-UZ').format(amount);
const demoSession = () => {try{const value=JSON.parse(sessionStorage.getItem('xivaDemoSession'));return value?.email==='demo@xiva.uz'?value:null}catch{return null}};
function goToLogin(next,id){const url=new URL('login.html',location.href);url.searchParams.set('next',next);if(id)url.searchParams.set('id',id);location.href=url.href}
function updateAuthUi(){const loggedIn=Boolean(demoSession());$('#authLabel').textContent=loggedIn?'Chiqish':'Kirish';$('#authLink').setAttribute('aria-label',loggedIn?'Demo hisobdan chiqish':'Demo hisobga kirish');updateBookingCount()}
function menuMarkup(venue){const items=demoMenus[venue.id];if(!items)return '';return `<section class="menu-section" aria-label="${escapeHtml(venue.name)} namuna menyusi"><div class="menu-header"><h3>Namuna menyu</h3><span>Narxlar demo</span></div><div class="menu-list">${items.map(item=>`<div class="menu-item"><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.detail)}</small></div><b>${formatPrice(item.price)} so‘m</b></div>`).join('')}</div><p class="menu-note">Bu taomlar va narxlar maskanning rasmiy menyusi emas. Buyurtmadan oldin aniqlang.</p></section>`}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3500)}
function setCategory(category){activeCategory=category;document.querySelectorAll('[data-category]').forEach(el=>el.classList.toggle('active',el.dataset.category===category));renderCards();$('#maskanlar').scrollIntoView({behavior:'smooth',block:'start'})}
function filteredVenues(){let list=venues.filter(v=>activeCategory==='all'||(activeCategory==='favorites'?favorites.includes(v.id):v.category===activeCategory));if(searchTerm){const q=searchTerm.toLocaleLowerCase('uz');list=list.filter(v=>[v.name,v.area,v.description,...v.tags].join(' ').toLocaleLowerCase('uz').includes(q))}const sort=$('#sortSelect').value;if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'uz'));if(sort==='category')list.sort((a,b)=>labels[a.category].localeCompare(labels[b.category],'uz'));return list}
function renderCards(){
  const list=filteredVenues();
  $('#resultCount').textContent=`${list.length} ta maskan`;
  $('#emptyState').classList.toggle('hidden',list.length>0);
  $('#cardsGrid').innerHTML=list.map(v=>{
    const prices=demoMenus[v.id]?.map(item=>item.price);
    const priceLine=prices?`<p class="card-menu-price">Namuna menyu · ${formatPrice(Math.min(...prices))} so‘mdan</p>`:'';
    return `<article class="venue-card"><div class="card-photo ${v.image}"><span class="photo-label">${labels[v.category]}</span><button class="favorite-btn ${favorites.includes(v.id)?'active':''}" type="button" data-favorite="${v.id}" aria-label="${escapeHtml(v.name)}: saralanganlarga qo‘shish" aria-pressed="${favorites.includes(v.id)}">${favorites.includes(v.id)?'♥':'♡'}</button>${v.demo?'<span class="demo-badge">Namuna e’lon</span>':''}</div><div class="card-body"><div class="card-topline"><span>✦ ${labels[v.category]}</span><span class="source-dot">${v.demo?'Demo e’lon':'Ochiq manba'}</span></div><h3>${escapeHtml(v.name)}</h3><p class="card-address">⌖ &nbsp;${escapeHtml(v.area)}</p><p class="card-description">${escapeHtml(v.description)}</p>${priceLine}<div class="card-bottom"><div><span>Bron holati</span><strong>Tasdiqlanishi kerak</strong></div><button type="button" data-details="${v.id}">Batafsil ko‘rish</button></div></div></article>`;
  }).join('');
}
function showDetail(id){
  const v=venues.find(item=>item.id===id);
  if(!v)return;
  $('#detailContent').innerHTML=`<div class="detail-image ${v.image}"><span>${v.demo?'Namuna e’lon':labels[v.category]}</span></div><div class="detail-main"><div class="section-mini">${v.demo?'DEMO MASKAN':'XIVADAGI MASKAN'}</div><h2>${escapeHtml(v.name)}</h2><p>${escapeHtml(v.description)}</p><div class="detail-data"><div><small>Manzil</small><strong>${escapeHtml(v.area)}</strong></div><div><small>Turi</small><strong>${labels[v.category]}</strong></div><div><small>Telefon</small><strong>${v.phone?`<a href="tel:${v.phone}">${escapeHtml(v.phone)}</a>`:'Ma’lumot yo‘q'}</strong></div><div><small>Ish vaqti</small><strong>${escapeHtml(v.hours||'Maskandan aniqlang')}</strong></div></div>${menuMarkup(v)}<div class="detail-actions"><button class="button-primary" type="button" data-book="${v.id}">${demoSession()?'Demo bron yaratish':'Kirish va bron qilish'}</button>${v.map?`<a href="${v.map}" target="_blank" rel="noopener">Xaritada ko‘rish</a>`:''}${v.sourceUrl?`<a href="${v.sourceUrl}" target="_blank" rel="noopener">Ma’lumot manbasi</a>`:''}</div><p class="detail-footnote">${v.demo?'Bu haqiqiy ijara e’loni emas. Narx, manzil va mavjudlik demo uchun kiritilmagan.':'Rasm umumiy illyustratsiya. Menyu narxlari demo; haqiqiy ma’lumotni maskan bilan tasdiqlang.'}</p></div>`;
  $('#detailDialog').showModal();
}
function showBooking(id){const v=venues.find(item=>item.id===id);if(!v)return;if(!demoSession()){goToLogin('book',id);return}$('#detailDialog').close();$('#bookingVenueId').value=id;$('#bookingVenue').textContent=v.name;$('#bookingDate').min=today();$('#bookingDate').value=$('#searchDate').value&&$('#searchDate').value>=today()?$('#searchDate').value:today();$('#bookingGuests').value=$('#guestSelect').value||2;$('#bookingTime').value='18:00';$('#bookingDialog').showModal()}
function saveBooking(event){event.preventDefault();if(!demoSession()){goToLogin('book',$('#bookingVenueId').value);return}const form=event.currentTarget;if(!form.reportValidity())return;const venue=venues.find(v=>v.id===$('#bookingVenueId').value);if(!venue)return;const date=$('#bookingDate').value;if(date<today()){toast('O‘tgan sanani tanlab bo‘lmaydi');return}const booking={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),venueId:venue.id,venueName:venue.name,date,time:$('#bookingTime').value,guests:Number($('#bookingGuests').value),name:$('#bookingName').value.trim(),phone:$('#bookingPhone').value.trim(),note:$('#bookingNote').value.trim(),createdAt:new Date().toISOString()};if(!booking.name||!booking.phone){toast('Ism va telefonni kiriting');return}bookings.unshift(booking);if(!storage.set('xivaBookings',bookings)){bookings.shift();toast('Brauzer xotirasiga saqlab bo‘lmadi');return}$('#bookingDialog').close();form.reset();updateBookingCount();toast('Demo bron so‘rovi saqlandi');showBookings()}
function updateBookingCount(){$('#bookingCount').textContent=demoSession()?bookings.length:0}
function showBookings(){if(!demoSession()){goToLogin('bookings');return}renderBookings();$('#bookingsDialog').showModal()}
function renderBookings(){$('#bookingsList').innerHTML=bookings.length?bookings.map(b=>`<div class="booking-item"><div class="booking-item-head"><h3>${escapeHtml(b.venueName)}</h3><small>DEMO SO‘ROV</small></div><p>${niceDate(b.date)} · ${escapeHtml(b.time)} · ${b.guests} kishi</p><p>${escapeHtml(b.name)} · ${escapeHtml(b.phone)}</p>${b.note?`<p>Izoh: ${escapeHtml(b.note)}</p>`:''}<button type="button" data-cancel="${b.id}">So‘rovni bekor qilish</button></div>`).join(''):'<div class="booking-empty">Hozircha demo bron so‘rovlari yo‘q.<br>Maskan tanlab, birinchi so‘rovni yarating.</div>'}

document.querySelectorAll('[data-category]').forEach(el=>el.addEventListener('click',()=>setCategory(el.dataset.category)));
$('#searchForm').addEventListener('submit',event=>{event.preventDefault();searchTerm=$('#searchInput').value.trim();renderCards();$('#maskanlar').scrollIntoView({behavior:'smooth',block:'start'})});
$('#searchInput').addEventListener('input',event=>{searchTerm=event.target.value.trim();renderCards()});
$('#sortSelect').addEventListener('change',renderCards);
$('#resetFilters').addEventListener('click',()=>{$('#searchInput').value='';searchTerm='';setCategory('all')});
$('#cardsGrid').addEventListener('click',event=>{const fav=event.target.closest('[data-favorite]');if(fav){const id=fav.dataset.favorite;favorites=favorites.includes(id)?favorites.filter(item=>item!==id):[...favorites,id];storage.set('xivaFavorites',favorites);renderCards();return}const detail=event.target.closest('[data-details]');if(detail)showDetail(detail.dataset.details)});
$('#detailContent').addEventListener('click',event=>{const btn=event.target.closest('[data-book]');if(btn)showBooking(btn.dataset.book)});
$('#bookingForm').addEventListener('submit',saveBooking);
$('#openBookings').addEventListener('click',showBookings);
$('#authLink').addEventListener('click',event=>{if(!demoSession())return;event.preventDefault();sessionStorage.removeItem('xivaDemoSession');updateAuthUi();toast('Demo hisobdan chiqdingiz')});
$('#bookingsList').addEventListener('click',event=>{const btn=event.target.closest('[data-cancel]');if(!btn)return;bookings=bookings.filter(b=>b.id!==btn.dataset.cancel);storage.set('xivaBookings',bookings);renderBookings();updateBookingCount();toast('Demo so‘rov bekor qilindi')});
[['#closeDetail','#detailDialog'],['#closeBooking','#bookingDialog'],['#closeBookings','#bookingsDialog']].forEach(([button,dialog])=>$(button).addEventListener('click',()=>$(dialog).close()));
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()}));
$('#searchDate').min=today();updateAuthUi();renderCards();
const openParams=new URLSearchParams(location.search);
if(openParams.get('open')==='book'&&openParams.get('id'))showBooking(openParams.get('id'));
if(openParams.get('open')==='bookings')showBookings();
if(openParams.has('open'))history.replaceState(null,'',location.pathname+location.hash);
