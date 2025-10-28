// 메뉴별 콘텐츠 데이터
const menuContent = {
    '#2025-performances': {
        title: '25년 공연작',
        description: '2025년 상연된 작품들을 살펴보세요'
    },
    '#current-performances': {
        title: '공연 중',
        description: '현재 상연 중인 작품을 확인하세요'
    },
    '#upcoming-performances': {
        title: '공연 예정',
        description: '향후 공연 예정인 작품을 알아보세요'
    }
};

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    const contentSection = document.querySelector('.content-section');
    const headerLinks = document.querySelectorAll('.header-item');
    const mainTitle = document.querySelector('.title-korean');
    const ctaText = document.querySelector('.cta-text');
    const musicianImage = document.querySelector('.musician-image img');
    
    // 헤더 메뉴 링크 클릭 이벤트
    headerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            const content = menuContent[href];
            // 실제로 하위 페이지 상태를 표시하기 위해 해시를 업데이트
            if (href) {
                location.hash = href;
            }
            
            if (content) {
                // 페이드 아웃 효과
                contentSection.style.transition = 'opacity 0.3s ease';
                contentSection.style.opacity = '0';
                
                setTimeout(() => {
                    // 콘텐츠 변경
                    mainTitle.textContent = content.title;
                    ctaText.textContent = content.description;
                    
                    // 페이드 인 효과
                    contentSection.style.opacity = '1';
                    
                    console.log(`페이지 변경: ${content.title}`);
                }, 300);
            }
        });
    });
    
    // 이미지 호버 효과
    if (musicianImage) {
        musicianImage.addEventListener('mouseenter', () => {
            musicianImage.style.transform = 'scale(1.05)';
            musicianImage.style.filter = 'grayscale(70%) contrast(1.2)';
        });
        
        musicianImage.addEventListener('mouseleave', () => {
            musicianImage.style.transform = 'scale(1)';
            musicianImage.style.filter = 'grayscale(100%) contrast(1.1)';
        });
    }
    
    // 로딩 애니메이션
    const elements = document.querySelectorAll('.content-section > *');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // 하위 페이지에서만 보이는 "메인으로" 버튼 생성/제어
    const backButton = document.createElement('button');
    backButton.className = 'back-home-button';
    backButton.type = 'button';
    backButton.textContent = '메인으로';
    document.body.appendChild(backButton);

    function updateBackButtonVisibility() {
        const onSubPage = location.hash && location.hash !== '#home' && location.hash !== '#';
        if (onSubPage) {
            backButton.classList.add('show');
        } else {
            backButton.classList.remove('show');
        }
    }

    // 메인으로 이동: 해시 제거 후 초기 텍스트 복원
    backButton.addEventListener('click', () => {
        history.pushState('', document.title, location.pathname + location.search);
        // 초기 상태로 복원
        mainTitle.textContent = '뮤지컬 맛보기';
        ctaText.textContent = '여기 한국 뮤지컬에 대한 모든것이 있습니다.';
        updateBackButtonVisibility();
    });

    // 해시 변경 시 표시 상태 갱신
    window.addEventListener('hashchange', updateBackButtonVisibility);
    // 첫 로드 시에도 갱신
    updateBackButtonVisibility();
});

// 스크롤 기반 애니메이션
function handleScrollAnimation() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    const contentSection = document.querySelector('.content-section');
    if (contentSection) {
        const scrollProgress = Math.min(scrollY / windowHeight, 1);
        const hue = 280 + (scrollProgress * 20);
        contentSection.style.background = `linear-gradient(180deg, hsl(${hue}, 30%, 85%) 0%, hsl(${hue + 10}, 40%, 80%) 100%)`;
    }
}

// 성능 최적화를 위한 디바운스 함수
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 스크롤 이벤트
const debouncedScrollHandler = debounce(handleScrollAnimation, 10);
window.addEventListener('scroll', debouncedScrollHandler);

// 반응형 이미지 최적화
function optimizeImageForDevice() {
    const image = document.querySelector('.musician-image img');
    if (!image) return;
    
    const isMobile = window.innerWidth <= 768;
    const isTablet = window.innerWidth <= 1024;
    
    if (isMobile) {
        image.src = image.src.replace('w=1000', 'w=500');
    } else if (isTablet) {
        image.src = image.src.replace('w=1000', 'w=800');
    }
}

// 윈도우 리사이즈 이벤트
window.addEventListener('resize', () => {
    optimizeImageForDevice();
});

// 초기 이미지 최적화
optimizeImageForDevice();