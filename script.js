document.getElementById("colorBtn").addEventListener("click", () => {
  const colors = ["#f0f8ff", "#e6e6fa", "#ffe4e1", "#f5fffa", "#fdf5e6"];
  document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
});
