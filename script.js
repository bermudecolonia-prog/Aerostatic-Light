// CONFIGURACIÓN: agrega aquí tu WhatsApp cuando estés listo. Formato: 51987654321 (sin + ni espacios).
const WHATSAPP_NUMBER = "";
const products = [
  {id:1,name:"Ramo Corazones",category:"Ramos",price:69.90,emoji:"💐",label:"MÁS PEDIDO",desc:"Un ramo delicado para decir cuánto quieres."},
  {id:2,name:"Burbuja con Nombre",category:"Ramos",price:89.90,emoji:"🎈",label:"PERSONALIZABLE",desc:"Globo burbuja con nombre o pequeño mensaje."},
  {id:3,name:"Osito con Globo",category:"Regalos",price:79.90,emoji:"🧸",label:"DETALLE ESPECIAL",desc:"Un compañero tierno para una fecha especial."},
  {id:4,name:"Caja Sorpresa",category:"Sorpresas",price:99.90,emoji:"🎁",label:"SORPRÉNDELA",desc:"Una presentación bonita para emocionar."},
  {id:5,name:"Ramo Rosa Perla",category:"Ramos",price:74.90,emoji:"🌷",label:"ELEGANTE",desc:"Tonos suaves para cumpleaños y aniversarios."},
  {id:6,name:"Caja Rosas y Chocolates",category:"Regalos",price:109.90,emoji:"🍫",label:"DULCE REGALO",desc:"Flores y dulces en una sola sorpresa."},
  {id:7,name:"Sorpresa de Cumpleaños",category:"Sorpresas",price:119.90,emoji:"🎂",label:"CELEBRACIÓN",desc:"Un detalle alegre para celebrar en grande."},
  {id:8,name:"Mini Ramo Especial",category:"Ramos",price:49.90,emoji:"🌸",label:"BONITO Y SUTIL",desc:"Un pequeño gesto que dice mucho."}
];
let cart = [];
const money = n => "S/ " + n.toFixed(2);
const productsEl = document.getElementById("products");
function renderProducts(filter="Todos"){
  productsEl.innerHTML = products.filter(p=>filter==="Todos"||p.category===filter).map(p=>`
    <article class="product-card">
      <div class="product-image"><span class="product-label">${p.label}</span><span class="emoji">${p.emoji}</span></div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="Agregar ${p.name}">+</button></div>
      </div>
    </article>`).join("");
}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function add(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();showToast("Agregado a tu bolsa ♡")}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("cartTotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><div><strong>${p.name}</strong><small>${money(p.price)} c/u</small></div><div class="qty"><button data-dec="${p.id}">−</button><span>${x.qty}</span><button data-inc="${p.id}">+</button></div></div>`}).join(""):'<p class="empty">Todavía no agregaste productos.</p>';
}
function openCart(){document.getElementById("cartPanel").classList.add("show");document.getElementById("cartBackdrop").classList.add("show")}
function closeCart(){document.getElementById("cartPanel").classList.remove("show");document.getElementById("cartBackdrop").classList.remove("show")}
function whatsapp(message){
  if(!WHATSAPP_NUMBER){showToast("Falta configurar el número de WhatsApp en script.js");return}
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}
productsEl.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(Number(b.dataset.add))});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)});
document.getElementById("cartItems").addEventListener("click",e=>{const inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]");if(inc)add(Number(inc.dataset.inc));if(dec){const x=cart.find(x=>x.id===Number(dec.dataset.dec));x.qty--;if(x.qty<=0)cart=cart.filter(y=>y.id!==x.id);renderCart()}});
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("cartBackdrop").onclick=closeCart;
document.getElementById("checkout").onclick=()=>{if(!cart.length){showToast("Agrega al menos un producto.");return}const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.name} x${x.qty} — ${money(p.price*x.qty)}`}).join("\n");const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);whatsapp(`¡Hola! Quiero hacer este pedido en Aerostatic Light:\n${lines}\nTotal referencial: ${money(total)}\n\nMi nombre:\nFecha y hora de entrega:\nDistrito y dirección:\nDedicatoria:\n\nSé que el envío se cotiza según ubicación y que se requiere 50% de adelanto. ¿Me ayudan a coordinar?`)};
document.getElementById("contactButton").onclick=()=>whatsapp("¡Hola! Quisiera información sobre sus ramos de globos y sorpresas.");
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("open"));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
