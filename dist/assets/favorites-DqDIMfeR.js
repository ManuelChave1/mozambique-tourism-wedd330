import{l as i,a as d,t as l,g as c,e as s}from"./utils-DAR0GBRy.js";const o=document.querySelector(".saved-list");function r(t){const n=new Set(c()),a=t.filter(({id:e})=>n.has(e));if(!a.length){o.innerHTML=`
      <div class="empty-favorites">
        <p>You haven't saved any destinations yet.</p>
        <a class="button button-teal" href="/#explore">Explore destinations</a>
      </div>`;return}o.innerHTML=a.map(e=>`
    <article class="saved-card">
      <img class="destination-image" src="${s(e.image)}" alt="${s(e.name)}" loading="lazy" />
      <div class="saved-card-content">
        <div>
          <h2>${s(e.name)}</h2>
          <p class="destination-province">${s(e.province)}</p>
        </div>
        <div class="saved-card-actions">
          <a class="button button-small button-teal" href="/details/details.html?id=${encodeURIComponent(e.id)}">View Details</a>
          <button class="button button-small button-remove" type="button" data-remove="${s(e.id)}">Remove</button>
        </div>
      </div>
    </article>`).join("")}async function v(){try{await i();const t=await d();r(t),o.addEventListener("click",n=>{const a=n.target.closest("[data-remove]");if(a)try{l(a.dataset.remove),r(t)}catch(e){console.error("Could not remove this saved destination.",e),o.insertAdjacentHTML("afterbegin",'<p class="error-message">Your browser could not update saved destinations.</p>')}}),window.addEventListener("storage",()=>r(t))}catch(t){console.error(t),o.innerHTML='<p class="error-message">Saved destinations could not be loaded. Please try again later.</p>'}}v();
