// 1. 平滑滚动（给导航栏其他链接用的）
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if(target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 2. 弹窗逻辑
const modal = document.getElementById("contact-modal");
const btn = document.getElementById("contact-btn");
const closeBtn = document.querySelector(".close-btn");

// 点击"联系"按钮，显示弹窗
btn.addEventListener("click", (e) => {
  e.preventDefault();
  modal.style.display = "flex"; 
});

// 点击右上角的 "x"，隐藏弹窗
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// 点击弹窗外部暗色背景，也能关闭弹窗
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// 控制台小彩蛋
console.log('%c欢迎访问赵庭凤的个人作品集！', 'color:#6a5acd;font-size:18px;font-weight:bold;');