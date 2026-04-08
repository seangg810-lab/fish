const loginBtn = document.querySelector('.login-btn');
const inputs = document.querySelectorAll('input');

// 監聽輸入事件
inputs.forEach(input => {
    input.addEventListener('input', () => {
        const username = inputs[0].value;
        const password = inputs[1].value;

        // 如果兩個框都有值，按鈕變深色
        if (username.length > 0 && password.length > 0) {
            loginBtn.style.opacity = '1';
        } else {
            loginBtn.style.opacity = '0.7';
        }
    });
});

// 攔截表單提交
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('登入功能測試成功！');
});