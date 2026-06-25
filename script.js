// Ждем загрузки DOM дерева
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Проверяем, нажимает ли пользователь на кнопку
    themeToggleBtn.addEventListener('click', () => {
        // Получаем текущую тему оформления
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            // Если была темная, включаем светлую
            document.documentElement.removeAttribute('data-theme');
            themeToggleBtn.textContent = 'Темная тема';
        } else {
            // Если была светлая, включаем темную
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggleBtn.textContent = 'Светлая тема';
        }
    });
});