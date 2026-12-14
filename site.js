"use strict";
const form=document.querySelector("#selection");
const boxes=[...form.querySelectorAll('input[type="checkbox"]')];
const email=document.querySelector("#email"), error=document.querySelector("#error");
const lead=document.querySelector("#signup-title"), submit=document.querySelector("#submit-btn");
const done=document.querySelector("#confirmation"), chosen=document.querySelector("#chosen");
const update=()=>{const n=boxes.filter(b=>b.checked).length;submit.textContent=n===2?"Проверить выбор: оба эфира":n===1?"Проверить выбор: один эфир":"Проверить выбор";done.hidden=true;error.hidden=true;chosen.replaceChildren();};
for(const box of boxes) box.addEventListener("change",update);
for(const a of document.querySelectorAll("a[data-choice]")) a.addEventListener("click",()=>{const choice=a.dataset.choice;for(const b of boxes)b.checked=choice==="both"||b.value===choice;update();requestAnimationFrame(()=>lead.focus({preventScroll:true}));});
form.addEventListener("submit",e=>{
  e.preventDefault();
  const picked=boxes.filter(b=>b.checked);
  if(!picked.length){error.textContent="Выберите хотя бы один эфир.";error.hidden=false;boxes[0].focus();return;}
  if(!email.validity.valid){error.textContent="Укажите электронную почту, например name@example.com.";error.hidden=false;email.focus();return;}
  error.hidden=true;
  const items=picked.map(b=>{const li=document.createElement("li");const label=b.closest("label");li.textContent=label.querySelector("strong").textContent+" · "+label.querySelector("small").textContent;return li;});
  chosen.replaceChildren(...items);email.value="";done.hidden=false;done.focus();
});
