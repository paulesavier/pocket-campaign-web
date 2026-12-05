
(function(){
var m=document.querySelector(".menu"),n=document.getElementById("nav");
m.addEventListener("click",function(){var o=n.classList.toggle("open");m.setAttribute("aria-expanded",o)});
document.querySelectorAll(".tog").forEach(function(b){b.addEventListener("click",function(){
document.querySelectorAll(".tog").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
var j=b.dataset.p==="jahr";document.getElementById("preis").textContent=j?"49 €":"4,99 €";
document.getElementById("einheit").textContent=j?"pro Jahr":"pro Monat"})});
document.querySelectorAll("form[data-mock]").forEach(function(f){
f.addEventListener("submit",function(e){e.preventDefault();var first=null;
f.querySelectorAll("[required]").forEach(function(i){
var old=i.parentNode.querySelector(".err");if(old)old.remove();
var bad=i.type==="checkbox"?!i.checked:!i.value.trim()||(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value));
i.removeAttribute("aria-invalid");i.removeAttribute("aria-describedby");
if(bad){var p=document.createElement("p");p.className="err";p.id=i.id+"-e";
p.textContent=i.type==="email"?"Bitte eine gültige E-Mail-Adresse eingeben.":"Dieses Feld ist erforderlich.";
i.parentNode.appendChild(p);i.setAttribute("aria-invalid","true");i.setAttribute("aria-describedby",p.id);first=first||i}});
var s=f.querySelector(".status");
if(first){s.textContent="Bitte korrigieren Sie die markierten Felder.";first.focus()}
else{s.textContent=f.dataset.mock;f.reset()}})});
})();
