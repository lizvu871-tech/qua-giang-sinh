const loginForm = document.getElementById("loginForm");
const snowLayer = document.getElementById("snowLayer");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Vui lòng nhập đầy đủ thông tin trước khi mở quà nhé!");
    return;
  }

  // Nếu muốn bắt buộc nhập đúng ngày sinh mới cho vào trang chủ, bật đoạn kiểm tra dưới đây:
  // const NGAY_SINH_EM = "2512";
  // if (password !== NGAY_SINH_EM) {
  //   alert("Sai Ngày Sinh Em rồi, thử lại nhé!");
  //   return;
  // }

  window.location.href = "trangchu.html";
});

function spawnSnow() {
  if (!snowLayer) return;
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = Math.random() > 0.45 ? "❄" : "•";
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = (Math.random() * 10 + 11) + "px";
  flake.style.opacity = (Math.random() * 0.5 + 0.45).toFixed(2);

  const duration = Math.random() * 4 + 5;
  flake.style.animationDuration = duration + "s";

  snowLayer.appendChild(flake);
  setTimeout(() => flake.remove(), duration * 1000);
}

setInterval(spawnSnow, 260);