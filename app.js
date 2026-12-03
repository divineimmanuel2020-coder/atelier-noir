const U=(id,w=900)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const G={coat:"1539533018447-63fcce2678e3",dress:"1539008835657-9e8e9680c956",blazer:"1591047139829-d91aecb6caea",tote:"1584917865442-de89df76afd3",trouser:"1506629905607-d9d7d5c2d7f3",bag:"1590874103328-eac38a683ce7",w1:"1445205170230-053b83016050",w2:"1515886657613-9f3515b0c78f",w3:"1496747611176-843222e1e57c",m1:"1552374196-1ab2a1c593e8",m2:"1507679799987-c73779587ccf",tee:"1521572163474-6864f9cf17ab",rack:"1490481651871-ab68de25d43d",store:"1441984904996-e0b6ba687e04",fold:"1483985988355-763728e1935b",cl:"1509631179647-0177331693ae",hero:"1539109136881-3be0616acf4b",ed:"1529139574466-a303027c1d8b",shoe:"1549298916-b41d501d3772",hb:"1548036328-c9fa89d128fa"};
const S=["XS","S","M","L","XL"],OS=["One size"];
const X=(id,name,type,price,tag,k,k2,desc,mat,care,sz=S)=>({id,name,type,price,tag,image:U(G[k]),gallery:[U(G[k],1200),U(G[k2],900),U(G.fold,900)],desc,mat,care,sizes:sz});
const products=[
X(1,"The Form Coat","Outerwear",285,"SIGNATURE PIECE","coat","w1","A longline silhouette with a sculpted shoulder, considered volume and a clean architectural finish.","80% virgin wool, 20% cashmere. Fully lined in cupro.","Dry clean only. Store on a wide hanger."),
X(2,"Column Dress","Ready-to-wear",198,"NEW ARRIVAL","dress","w2","An effortless column cut that moves with the body. Wear alone or layered.","100% Tencel™ crepe.","Gentle machine wash at 30°C. Steam to finish."),
X(3,"Soft Structure Blazer","Ready-to-wear",240,"WARDROBE ICON","blazer","m2","A relaxed tailored blazer with precise lines and a little room for interpretation.","65% wool, 35% recycled polyester. Half-lined.","Dry clean. Press with a cloth."),
X(4,"The Everyday Tote","Accessories",125,"OBJECT NO. 04","tote","hb","A generous carryall in a minimal form, made for the rhythm of everyday life.","Vegetable-tanned leather, cotton lining.","Wipe with a dry cloth. Avoid prolonged moisture.",OS),
X(5,"Wide-Leg Trouser","Ready-to-wear",165,"MODERN ESSENTIAL","trouser","w3","Fluid tailoring, a high rise and a generous leg for a refined everyday uniform.","97% wool, 3% elastane.","Dry clean or hand wash cold."),
X(6,"Sculpted Shoulder Bag","Accessories",175,"LIMITED EDIT","bag","hb","A compact statement in tactile form, with room for only what matters.","Smooth calf leather, suede lining.","Wipe clean. Condition twice a year.",OS),
X(7,"Boxy Cotton Tee","Ready-to-wear",68,"ESSENTIAL","tee","m1","A heavyweight organic cotton tee with a boxy cut and clean neckline.","100% organic cotton, 240gsm.","Machine wash at 30°C."),
X(8,"Tailored Overshirt","Outerwear",148,"NEW ARRIVAL","m1","m2","A structured overshirt that works as a light jacket or a layering piece.","100% cotton twill.","Machine wash cold. Line dry."),
X(9,"Pleated Midi Skirt","Ready-to-wear",132,"BEST SELLER","w2","dress","Soft knife pleats in a fluid midi length with an invisible side zip.","100% recycled polyester crepe.","Gentle wash. Do not tumble dry."),
X(10,"Trench, Reimagined","Outerwear",320,"LIMITED EDIT","w1","coat","A modern trench with a dropped shoulder and hidden placket in water-resistant cotton.","100% organic cotton gabardine.","Dry clean recommended."),
X(11,"Leather Card Holder","Accessories",58,"OBJECT NO. 11","hb","bag","A slim card holder in full-grain leather, designed to age beautifully.","Full-grain leather.","Wipe clean with a dry cloth.",OS),
X(12,"Minimal Leather Sneaker","Accessories",210,"NEW ARRIVAL","shoe","fold","A clean low-top sneaker in Italian leather with a cushioned insole.","Calf leather upper, rubber sole.","Wipe clean. Use shoe trees.",["38","39","40","41","42","43"])];
const cats=[["Outerwear","Coats & layers","coat"],["Ready-to-wear","Tailoring & dresses","dress"],["Accessories","Bags & objects","bag"],["All","Everything","rack"]];
const craft=[["Natural fibres","Wool, cotton, linen and Tencel™ chosen for feel and longevity."],["Small runs","Produced in limited quantities to avoid waste and keep pieces special."],["Fair production","Family-run ateliers with transparent, fairly paid work."],["Built to last","Reinforced seams and pressing that keeps shape for years."]];
const looks=[["w1","tall"],["m1",""],["w3",""],["ed","wide"],["m2","tall"],["rack",""],["store",""],["w2","wide"]];
const revs=[["The Form Coat is the best coat I own. The shoulder, the weight, everything is right.","Amelia R., New York"],["Beautifully made and exactly as described. Alterations were fast and free.","Daniel K., London"],["The trousers fit perfectly. Quiet, well-cut clothing is hard to find.","Sofia M., Toronto"]];
const perks=[["Free shipping","On orders over $250"],["30-day returns","Free and simple"],["Free alterations","Hems and tailoring"],["Gift wrapping","Complimentary on request"]];
const posts=[["The wardrobe study","On building a personal uniform","fold"],["Objects & material","Texture is a language","cl"],["Point of view","Finding your own silhouette","m1"]];
const faqs=[["How long does shipping take?","Orders ship within 2 business days. Standard delivery takes 3–5 business days; express is 1–2 days. Orders over $250 ship free."],["What is your returns policy?","Return unworn items with tags within 30 days for a full refund. Returns are free."],["How do I find my size?","Each piece lists its sizes. If you are between sizes, size up for a relaxed fit. Our team can advise by email."],["Do you offer alterations?","Yes, complimentary hemming and basic tailoring on all ready-to-wear."],["How should I care for my pieces?","Each product page lists materials and care. Store coats on wide hangers and rotate bags."],["Do you ship internationally?","Yes, to most countries. Duties are shown at checkout."]];
const $=s=>document.querySelector(s);let bag=[],sel={},cat="All",q="",sort="feat";try{bag=JSON.parse(localStorage.getItem("noir-bag2")||"[]")}catch(e){}
const money=n=>"$"+n;
const POOL=["1539533018447-63fcce2678e3","1539008835657-9e8e9680c956","1591047139829-d91aecb6caea","1584917865442-de89df76afd3","1506629905607-d9d7d5c2d7f3","1590874103328-eac38a683ce7","1539109136881-3be0616acf4b","1529139574466-a303027c1d8b","1483985988355-763728e1935b","1490481651871-ab68de25d43d","1509631179647-0177331693ae"].map(i=>U(i,900));
const PH="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#e6e0d5"/><text x="150" y="205" font-family="Georgia" font-size="22" letter-spacing="6" text-anchor="middle" fill="#8c2f24">ATELIER NOIR</text></svg>');
let ic=0;function nx(el){const n=+el.dataset.n||0;if(n>=POOL.length){el.onerror=null;el.src=PH;return}el.dataset.n=n+1;el.src=POOL[(n+(+el.dataset.o||0))%POOL.length]}
const img=(s,a="",l="lazy")=>`<img src="${s}" alt="${a}" loading="${l}" data-o="${ic++%POOL.length}" onerror="nx(this)">`;
function notify(t){$("#toast").textContent=t;$("#toast").classList.add("show");clearTimeout(window.nt);window.nt=setTimeout(()=>$("#toast").classList.remove("show"),2400)}
function render(){let l=products.filter(p=>(cat==="All"||p.type===cat)&&(!q||(p.name+p.type+p.tag).toLowerCase().includes(q)));if(sort==="low")l.sort((a,b)=>a.price-b.price);if(sort==="high")l.sort((a,b)=>b.price-a.price);
$("#catalog").innerHTML=l.length?l.map(p=>`<article class="item" data-id="${p.id}"><div class="item-image">${img(p.image,p.name)}<span>${p.tag}</span></div><div class="item-copy"><h3>${p.name}</h3><p>${p.type.toUpperCase()}</p><strong>${money(p.price)}</strong></div></article>`).join(""):"<p>No pieces match that search.</p>"}
function persist(){try{localStorage.setItem("noir-bag2",JSON.stringify(bag))}catch(e){}drawBag()}
function add(id,size){const k=bag.find(a=>a.id===id&&a.size===size);k?k.qty++:bag.push({id,size,qty:1});persist();notify("Added to your bag.")}
function drawBag(){const n=bag.reduce((a,b)=>a+b.qty,0),t=bag.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0);$("#count").textContent=n;$("#bag-count").textContent=n;$("#subtotal").textContent=money(t);
$("#ship").innerHTML=t>=250?"You've unlocked free shipping.":`Add ${money(250-t)} more for free shipping.`+`<div><i style="width:${Math.min(100,t/2.5)}%"></i></div>`;
$("#bag-lines").innerHTML=bag.length?bag.map((x,i)=>{const p=products.find(y=>y.id===x.id);return`<div class="bag-line">${img(p.image,p.name)}<div><h4>${p.name}</h4><small>Size ${x.size} · ${money(p.price)}</small><div class="quantity"><button data-i="${i}" data-d="-1">−</button>${x.qty}<button data-i="${i}" data-d="1">+</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join(""):"<p>Your bag is currently empty.</p>"}
function detail(id){const p=products.find(x=>x.id===id);sel[id]=p.sizes[p.sizes.length>1?2:0]||p.sizes[0];
$("#product-detail").innerHTML=`<div class="pd"><div class="pd-gal">${p.gallery.map((g,i)=>img(g,p.name,"eager")).join("")}</div><div class="pd-info"><p class="kicker">${p.tag}</p><h2>${p.name}</h2><div class="pr">${money(p.price)}</div><p>${p.desc}</p><p style="font-size:12px;letter-spacing:2px">SIZE</p><div class="sizes">${p.sizes.map(s=>`<button class="${s===sel[id]?"on":""}" data-s="${s}" style="${s.length>3?"width:auto;padding:0 16px":""}">${s}</button>`).join("")}</div><button class="btn" id="add-detail">ADD TO BAG</button><details open><summary>MATERIALS</summary><p>${p.mat}</p></details><details><summary>CARE</summary><p>${p.care}</p></details><details><summary>SHIPPING & RETURNS</summary><p>Free shipping over $250. Free 30-day returns on unworn items.</p></details></div></div>`;
$("#product-modal").classList.add("open");document.body.style.overflow="hidden";
document.querySelectorAll(".sizes button").forEach(b=>b.onclick=()=>{sel[id]=b.dataset.s;document.querySelectorAll(".sizes button").forEach(x=>x.classList.toggle("on",x===b))});
$("#add-detail").onclick=()=>add(id,sel[id])}
function closeAll(){["#product-modal","#search"].forEach(s=>$(s).classList.remove("open"));$("#bag").classList.remove("open");$("#shade").classList.remove("on");document.body.style.overflow=""}
const openBag=()=>{$("#bag").classList.add("open");$("#shade").classList.add("on")};
document.addEventListener("click",e=>{const it=e.target.closest(".item");if(it){detail(+it.dataset.id);return}
const f=e.target.closest("[data-cat]");if(f){cat=f.dataset.cat;buildFilters();render();$("#collection").scrollIntoView();return}
const b=e.target.closest(".quantity button");if(b){const x=bag[+b.dataset.i];x.qty+=+b.dataset.d;if(x.qty<1)bag.splice(+b.dataset.i,1);persist()}});
$("#bag-open").onclick=openBag;$("#bag-close").onclick=closeAll;$("#shade").onclick=closeAll;$("#modal-close").onclick=closeAll;$("#search-close").onclick=closeAll;
$("#search-open").onclick=()=>{$("#search").classList.add("open");$("#search-input").focus()};$("#search-input").oninput=e=>{q=e.target.value.trim().toLowerCase();render()};
document.onkeydown=e=>{if(e.key==="Escape")closeAll()};$("#menu").onclick=()=>$("#nav").classList.toggle("open");document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("open"));
$("#checkout").onclick=()=>{if(!bag.length){notify("Your bag is empty.");return}bag=[];persist();closeAll();notify("Demo checkout complete — no payment taken.")};
$("#signup").onsubmit=e=>{e.preventDefault();e.target.reset();notify("Welcome to the Noir Letter (demo).")};
$("#sort").onchange=e=>{sort=e.target.value;render()};
function buildFilters(){$("#filters").innerHTML=["All","Ready-to-wear","Outerwear","Accessories"].map(c=>`<button class="${c===cat?"active":""}" data-cat="${c}">${c==="All"?"All pieces":c}</button>`).join("")}
buildFilters();
$("#cats").innerHTML=cats.map(c=>`<div class="cat" data-cat="${c[0]}">${img(U(G[c[2]]),c[0])}<div><h3>${c[0]==="All"?"Shop all":c[0]}</h3><span>${c[1].toUpperCase()} ↗</span></div></div>`).join("");
$("#cgrid").innerHTML=craft.map((c,i)=>`<div><i>0${i+1}</i><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join("");
$("#look").innerHTML=looks.map(l=>`<div class="${l[1]}" style="overflow:hidden;${l[1]==="tall"?"grid-row:span 2":""}">${img(U(G[l[0]],900),"Lookbook")}</div>`).join("");
$("#rev").innerHTML=revs.map(r=>`<div class="rv"><div class="st">★★★★★</div><q>“${r[0]}”</q><small>${r[1].toUpperCase()}</small></div>`).join("");
$("#perks").innerHTML=perks.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join("");
$("#jg").innerHTML=posts.map(p=>`<article>${img(U(G[p[2]],700),p[1])}<span>${p[0].toUpperCase()}</span><h3>${p[1]}</h3><p>Read the note ↗</p></article>`).join("");
$("#faqs").innerHTML=faqs.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
render();drawBag();
