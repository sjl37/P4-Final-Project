// DEVELOPER: Sean Lee, IS117-001, Fall 2026
(function(){
var s=document.getElementById("search"),t=document.getElementById("tier"),l=document.getElementById("len");
function f(){var q=s.value.toLowerCase(),v=t.value;
document.querySelectorAll("#progTable tbody tr").forEach(function(r){
r.style.display=(r.textContent.toLowerCase().indexOf(q)>-1&&(!v||r.dataset.tier===v)&&(!l.value||r.cells[1].textContent.indexOf(l.value)>-1))?"":"none";});}
if(s&&t&&l){s.addEventListener("input",f);t.addEventListener("change",f);l.addEventListener("change",f);}
var form=document.getElementById("contactForm");
if(form){form.addEventListener("submit",function(e){e.preventDefault();document.getElementById("formMsg").classList.remove("d-none");form.reset();});}
})();
