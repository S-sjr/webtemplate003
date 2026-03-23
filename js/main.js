// 移动端菜单切换功能
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    // 切换菜单显示/隐藏
    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
        // 更改菜单图标
        const icon = menuToggle.querySelector('i');
        if (menu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // 点击菜单项后关闭菜单（仅移动端）
    const menuItems = menu.querySelectorAll('a');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                menu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });



    // 滚动动画效果
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.section-title, .section-description, .project-card, .contact-info');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementPosition < windowHeight - 100) {
                element.classList.add('fade-in');
            }
        });
    };

    // 初始加载和滚动时触发动画
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // 初始检查可见元素

    // 数字主题动态背景效果
    function createDigitalBackground() {
        const bgContainer = document.getElementById('digitalBackground');
        if (!bgContainer) return;

        // 清除现有波点
        bgContainer.innerHTML = '';

        // 根据屏幕大小确定波点数量
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const dotCount = Math.floor((screenWidth * screenHeight) / 10000); // 根据屏幕面积计算波点数量

        // 创建波点元素
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('div');
            
            // 随机大小（小、中、大）
            const sizes = ['small', 'medium', 'large'];
            const size = sizes[Math.floor(Math.random() * sizes.length)];
            dot.classList.add('dot', size);

            // 随机位置
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            dot.style.left = `${left}%`;
            dot.style.top = `${top}%`;

            // 随机动画延迟和持续时间
            const delay = Math.random() * 5;
            const duration = 3 + Math.random() * 4;
            dot.style.animationDelay = `${delay}s`;
            dot.style.animationDuration = `${duration}s`;

            bgContainer.appendChild(dot);
        }
    }

    // 页面加载时创建背景
    createDigitalBackground();

    // 窗口大小改变时重新创建背景
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(createDigitalBackground, 250);
    });
});