"use strict";
const form=document.querySelector("#selection");
const boxes=[...form.querySelectorAll('input[type="checkbox"]')];
const email=document.querySelector("#email"), error=document.querySelector("#error");
const lead=document.querySelector("#signup-title"), submit=document.querySelector("#submit-btn");
const done=document.querySelector("#confirmation"), chosen=document.querySelector("#chosen");
const caption=document.querySelector("#format-caption"), intro=document.querySelector("#format-copy");
const legend=document.querySelector("#format-legend"), free=document.querySelector("#back-to-free");
let mode="free";
const update=()=>{const n=boxes.filter(b=>b.checked).length;submit.textContent=mode==="paid"?"Проверить пакет: два эфира":n===2?"Проверить выбор: оба эфира":n===1?"Проверить выбор: один эфир":"Проверить выбор";done.hidden=true;error.hidden=true;chosen.replaceChildren();};
const choose=(choice)=>{
  mode=choice==="paid"?"paid":"free";
  const paid=mode==="paid";
  for(const b of boxes){b.checked=choice==="both"||paid||b.value===choice;b.disabled=paid;}
  caption.textContent=paid?"ПЛАТНОЕ УЧАСТИЕ":"БЕСПЛАТНОЕ УЧАСТИЕ";
  intro.textContent=paid?"В пакет входят два эфира. Предварительная цена 2 500 рублей. Проверка не списывает деньги.":"Почту нужно указать один раз, даже если вы выбираете оба эфира.";
  legend.textContent=paid?"Оба эфира в пакете":"Выберите один или оба эфира";
  free.hidden=!paid;update();
};
for(const box of boxes) box.addEventListener("change",update);
for(const a of document.querySelectorAll("a[data-choice]")) a.addEventListener("click",()=>{choose(a.dataset.choice);requestAnimationFrame(()=>lead.focus({preventScroll:true}));});
free.addEventListener("click",()=>{choose("both");lead.focus({preventScroll:true});});
form.addEventListener("submit",e=>{
  e.preventDefault();
  const picked=boxes.filter(b=>b.checked);
  if(!picked.length){error.textContent="Выберите хотя бы один эфир.";error.hidden=false;boxes[0].focus();return;}
  if(!email.validity.valid){error.textContent="Укажите электронную почту, например name@example.com.";error.hidden=false;email.focus();return;}
  error.hidden=true;
  const items=picked.map(b=>{const li=document.createElement("li");const label=b.closest("label");li.textContent=label.querySelector("strong").textContent+" · "+label.querySelector("small").textContent;return li;});
  chosen.replaceChildren(...items);email.value="";done.hidden=false;done.focus();
});
