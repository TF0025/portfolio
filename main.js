// 平滑滚动
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// 控制台彩蛋
console.log('%c欢迎访问赵庭凤的个人作品集！', 'color:#667eea;font-size:18px;');