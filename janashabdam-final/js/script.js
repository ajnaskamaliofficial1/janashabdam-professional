
document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.querySelector(".menu"), nav=document.querySelector("nav");
  if(menu) menu.addEventListener("click",()=>nav.classList.toggle("open"));
  document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
  document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
});
function demoSubmit(e){
  e.preventDefault();
  alert("നന്ദി. ഇത് ഇപ്പോൾ demo ആണ്. Backend ചേർത്താൽ നിങ്ങളുടെ റിപ്പോർട്ട് യഥാർത്ഥ database-ലേക്ക് അയയ്ക്കാം.");
}

