document.addEventListener('DOMContentLoaded', () => {
    const recommendBtn = document.getElementById('recommend-btn');
    const foodNameDisplay = document.getElementById('food-name');
    const foodImageDisplay = document.getElementById('food-image');
    const themeSwitch = document.getElementById('checkbox');

    const foodItems = [
        '피자', '치킨', '떡볶이', '짜장면', '김치찌개', '된장찌개', '초밥', '파스타', '햄버거', '라면',
        '스테이크', '불고기', '비빔밥', '삼겹살', '족발', '보쌈', '아이스크림', '샐러드', '샌드위치', '국밥'
    ];

    // Function to set the theme
    function setTheme(isDark) {
        if (isDark) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
            themeSwitch.checked = true;
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
            themeSwitch.checked = false;
        }
    }

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        setTheme(false);
    } else {
        setTheme(true);
    }

    // Theme switcher event listener
    themeSwitch.addEventListener('change', () => {
        setTheme(themeSwitch.checked);
    });

    recommendBtn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * foodItems.length);
        const recommendedFood = foodItems[randomIndex];

        foodNameDisplay.textContent = recommendedFood;
        foodImageDisplay.src = `https://source.unsplash.com/300x300/?${recommendedFood}&sig=${Date.now()}`;
        foodImageDisplay.alt = recommendedFood + ' 이미지';
    });
});