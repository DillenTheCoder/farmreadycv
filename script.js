
function nextStep() {
  document.querySelector(".hero").style.opacity = 0;
  setTimeout(() => {
    document.querySelector(".next-section").style.display = "block";
  }, 400);
}