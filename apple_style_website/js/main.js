document.addEventListener("DOMContentLoaded",()=>{
  const list=document.getElementById("product-list");
  if(list){
    fetch("data/products.json").then(r=>r.json()).then(data=>{
      data.forEach(p=>{
        const card=document.createElement("div");
        card.className="product-card";
        card.innerHTML=`<img src="${p.image}" alt="${p.name}" />
                        <h4>${p.name}</h4>
                        <p>${p.description}</p>
                        <a class="btn" href="#">Buy Now</a>`;
        list.appendChild(card);
      });
    });
  }
});