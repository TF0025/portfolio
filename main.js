// 获取所有的弹窗触发按钮、弹窗元素和关闭按钮
const modalBtns = document.querySelectorAll('.modal-btn');
const modals = document.querySelectorAll('.modal');
const closeBtns = document.querySelectorAll('.close-btn');

// 1. 打开弹窗逻辑：遍历每个按钮，点击时找到对应的弹窗并显示
modalBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = btn.getAttribute('data-target');
    const targetModal = document.getElementById(targetId);
    if (targetModal) {
      targetModal.style.display = "flex"; 
    }
  });
});

// 2. 关闭弹窗逻辑：点击右上角 "x" 关闭
closeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // 找到当前按钮所在的弹窗并隐藏
    btn.closest('.modal').style.display = "none";
  });
});

// 3. 点击弹窗外部暗色背景也能关闭弹窗
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = "none";
  }
});

// 4. 平滑滚动（给首页“查看我的项目”按钮用的）
const scrollBtn = document.querySelector('a[href^="#"]');
if (scrollBtn) {
  scrollBtn.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(scrollBtn.getAttribute('href'));
    if(target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

console.log('%c欢迎访问赵庭凤的个人作品集！', 'color:#6a5acd;font-size:18px;font-weight:bold;');