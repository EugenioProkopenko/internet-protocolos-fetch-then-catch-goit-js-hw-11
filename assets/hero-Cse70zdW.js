(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function t(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(e){if(e.ep)return;e.ep=!0;const r=t(e);fetch(e.href,r)}})();//!==============================
const c={formEl:document.querySelector(".js-hero-form"),heroEl:document.querySelector(".js-hero-container")};//!==================================
c.formEl.addEventListener("submit",a=>{a.preventDefault();const t=new FormData(a.target).get("query");i(t).then(s=>{const e=p(s);c.heroEl.insertAdjacentHTML("afterbegin",e)})});//!================================================
function i(a){const o="https://superhero-search.p.rapidapi.com",t="/api/",s=new URLSearchParams({hero:a}),e=o+t+"?"+s;return console.log(e),fetch(e,{headers:{"x-rapidapi-key":"77a19c2619msh6fcc65e054db545p13d384jsn4db52fbf1d5c","x-rapidapi-host":"superhero-search.p.rapidapi.com","Content-Type":"application/json"}}).then(n=>n.json())}//!=============================================
function p(a){const{appearance:o,biography:t,images:s,name:e,powerstats:r}=a;return`<div class="hero-card card">
    <div class="image-container">
        <img
          src="${s.lg}"
          alt="#"
          class="hero-image"
        />
     </div>
     <div class="hero-body">
        <h4 class="hero-name">${e}</h4>

        <div class="hero-powerstats">
            <p class="hero-bio">FullName - ${t.fullName}</p>
            <p class="hero-bio">Publisher - ${t.publisher}</p>
            <p class="hero-bio">Alignment - ${t.alignment}</p>
            <p class="hero-bio">Gender - ${o.gender}</p>
            <p class="hero-bio">Race - ${o.race}</p>


        </div>
        <div class="hero-powerstats">
            <span>Power: ${r.power}</span>
            <span>Strength: ${r.strength}</span>
            <span>Speed: ${r.speed}</span>
            <span>Combat: ${r.combat}</span>

        </div>
      </div>
   </div>`}
//# sourceMappingURL=hero-Cse70zdW.js.map
