// 获取按钮元素
const btn = document.getElementById('myBtn');
// 获取显示文字元素
const demo = document.getElementById('demo');

// 点击按钮触发事件
btn.addEventListener('click', function() {
    demo.innerText = '🎉 按钮点击成功！VS Code 开发网站超简单！';
});
// 简化版：无缝轮播 + 点击必切换 + 永不消失
document.addEventListener('DOMContentLoaded', function() {
  // 1. 获取核心元素（必须和HTML类名一致！）
  const slidesContainer = document.querySelector('.banner-slides');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const dotsContainer = document.querySelector('.banner-dots');
  
  // 2. 基础参数
  const originalSlides = document.querySelectorAll('.banner-slide');
  const slideCount = originalSlides.length;
  let currentIndex = 0;

  // 3. 初始化：首尾复制图片（无缝核心）
  if (slideCount > 1) {
    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[slideCount - 1].cloneNode(true);
    slidesContainer.appendChild(firstClone);
    slidesContainer.insertBefore(lastClone, originalSlides[0]);
  }
  const allSlides = document.querySelectorAll('.banner-slide');
  const totalSlides = allSlides.length;
  slidesContainer.style.width = `${totalSlides * 100}%`;
  // 初始位置：显示原始第一张
  slidesContainer.style.transform = `translateX(-${100 / totalSlides}%)`;

  // 4. 初始化圆点
  originalSlides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = `banner-dot ${idx === 0 ? 'active' : ''}`;
    dot.onclick = () => goToSlide(idx);
    dotsContainer.appendChild(dot);
  });
  const dots = document.querySelectorAll('.banner-dot');

  // 5. 核心切换函数（点击必执行）
  function goToSlide(targetIdx) {
    // 跳过无图/只有1张图的情况
    if (slideCount <= 1) return;

    // 计算目标位置
    let targetPos = targetIdx + 1;
    // 开启平滑过渡
    slidesContainer.style.transition = 'transform 0.5s ease';
    slidesContainer.style.transform = `translateX(-${(100 / totalSlides) * targetPos}%)`;

    // 更新圆点
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === targetIdx);
    });

    // 无缝逻辑：过渡结束后重置位置
    slidesContainer.ontransitionend = function() {
      // 右滑到克隆的第一张 → 切回原始第一张
      if (targetIdx >= slideCount) {
        slidesContainer.style.transition = 'none';
        slidesContainer.style.transform = `translateX(-${100 / totalSlides}%)`;
        currentIndex = 0;
        dots.forEach((dot, idx) => dot.classList.toggle('active', idx === 0));
      }
      // 左滑到克隆的最后一张 → 切回原始最后一张
      else if (targetIdx < 0) {
        slidesContainer.style.transition = 'none';
        slidesContainer.style.transform = `translateX(-${(100 / totalSlides) * slideCount}%)`;
        currentIndex = slideCount - 1;
        dots.forEach((dot, idx) => dot.classList.toggle('active', idx === slideCount - 1));
      } else {
        currentIndex = targetIdx;
      }
    };
  }

  // 6. 绑定按钮点击（直接执行，不拦截）
  nextBtn.onclick = function() {
    goToSlide(currentIndex + 1);
  };
  prevBtn.onclick = function() {
    goToSlide(currentIndex - 1);
  };

  // 7. 自动播放（简单版）
  let autoplay = setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 3000);

  // 8. 悬停暂停
  const bannerSlider = document.querySelector('.banner-slider');
  bannerSlider.onmouseenter = () => clearInterval(autoplay);
  bannerSlider.onmouseleave = () => {
    autoplay = setInterval(() => goToSlide(currentIndex + 1), 3000);
  };
});
// 鼠标悬浮切换栏目内容
document.addEventListener('DOMContentLoaded', function() {
  const tabItems = document.querySelectorAll('.tab-item');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      // 1. 移除所有标签和面板的激活状态
      tabItems.forEach(i => i.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      
      // 2. 给当前标签添加激活状态
      this.classList.add('active');
      
      // 3. 显示对应面板
      const tabId = this.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });
});
// 招生专栏大图轮播
document.addEventListener('DOMContentLoaded', function() {
  const banner = document.querySelector('.admission-banner img');
  const prevBtn = document.querySelector('.admission-prev');
  const nextBtn = document.querySelector('.admission-next');
  const images = [
    'https://picsum.photos/1200/600?random=20',
    'https://picsum.photos/1200/600?random=21',
    'https://picsum.photos/1200/600?random=22'
  ];
  let currentIdx = 0;

  function updateBanner() {
    banner.src = images[currentIdx];
  }

  prevBtn.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + images.length) % images.length;
    updateBanner();
  });

  nextBtn.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % images.length;
    updateBanner();
  });
});

const list = document.getElementById('carouselList');
const prev = document.getElementById('prevBtn');
const next = document.getElementById('nextBtn');
let originalCards = document.querySelectorAll('.feature-card'); // 原始卡片
let allCards;
let cardWidth;
let current = 0;
let autoPlay;
let isCloned = false; // 标记是否已克隆卡片
let isTransitioning = false; // 防止滚动过程中重复点击

// 初始化：克隆卡片+计算宽度
function initCarousel() {
  // 1. 只克隆一次卡片（避免重复克隆）
  if (!isCloned) {
    cloneCards();
    isCloned = true;
  }
  
  // 2. 强制刷新布局，确保宽度计算准确
  list.style.display = 'none';
  setTimeout(() => {
    list.style.display = 'flex';
    // 重新获取所有卡片（原始+克隆）
    allCards = document.querySelectorAll('.feature-card');
    // 计算单张卡片宽度（含间距12px）
    cardWidth = document.querySelector('.feature-card').offsetWidth + 15;
    updateSlide();
  }, 10);
}

// 克隆原始卡片到列表末尾（核心：无缝滚动的基础）
function cloneCards() {
  originalCards.forEach(card => {
    const clone = card.cloneNode(true); // 深克隆卡片
    list.appendChild(clone);
  });
}

// 下一张：全程平滑滑动，无瞬间跳转
function nextSlide() {
  if (isTransitioning) return; // 防止重复触发
  isTransitioning = true;
  
  current++;
  updateSlide();
  
  // 当滚动到原始最后一张的下一张（克隆的第一张）时
  if (current === originalCards.length) {
    // 等待滑动动画结束后，无感知切回原始位置
    setTimeout(() => {
      // 关闭过渡动画，瞬间复位
      list.style.transition = 'none';
      current = 0;
      updateSlide();
      // 重新开启过渡动画
      setTimeout(() => {
        list.style.transition = 'transform 0.4s ease';
        isTransitioning = false;
      }, 50);
    }, 400); // 等待动画结束（和transition时长一致）
  } else {
    // 普通滚动，动画结束后解锁
    setTimeout(() => {
      isTransitioning = false;
    }, 400);
  }
}

// 上一张：全程平滑滑动，无瞬间跳转
function prevSlide() {
  if (isTransitioning) return;
  isTransitioning = true;
  
  // 如果当前在原始第一张，先切到克隆最后一张（无动画）
  if (current === 0) {
    list.style.transition = 'none';
    current = originalCards.length;
    updateSlide();
    // 开启动画，平滑向左滚动
    setTimeout(() => {
      list.style.transition = 'transform 0.4s ease';
      current--;
      updateSlide();
      setTimeout(() => {
        isTransitioning = false;
      }, 400);
    }, 50);
  } else {
    // 普通向左滚动
    current--;
    updateSlide();
    setTimeout(() => {
      isTransitioning = false;
    }, 400);
  }
}

// 更新滚动位置（核心：精准计算）
function updateSlide() {
  list.style.transform = `translateX(-${current * cardWidth}px)`;
}

// 自动播放
function startAuto() {
  autoPlay = setInterval(nextSlide, 3500);
}

// 按钮事件
next.addEventListener('click', () => {
  clearInterval(autoPlay);
  nextSlide();
  startAuto();
});
prev.addEventListener('click', () => {
  clearInterval(autoPlay);
  prevSlide();
  startAuto();
});

// 悬停暂停
list.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlay));
list.parentElement.addEventListener('mouseleave', startAuto);

// 窗口变化重新计算
window.addEventListener('resize', () => {
  // 重置克隆标记，重新计算
  isCloned = false;
  isTransitioning = false;
  initCarousel();
});

// 初始化执行
initCarousel();
startAuto();





// 动态数字计数函数（兼容整数/带单位/小数）
function animateCounter(element, targetNum, displayText = '', duration = 2000) {
  let current = 0;
  const step = targetNum / (duration / 16); // 60帧/秒
  const timer = setInterval(() => {
    current += step;
    if (current >= targetNum) {
      clearInterval(timer);
      current = targetNum;
      // 优先显示自定义文本（如 2、51.7），否则显示整数
      element.textContent = displayText ? displayText : Math.floor(current);
    } else {
      // 动画过程中显示整数
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// 简化版：页面加载后立即执行动画（适合板块在页面顶部）
document.addEventListener('DOMContentLoaded', function() {
  // 遍历所有计数器
  document.querySelectorAll('.counterDX').forEach(el => {
    const target = Number(el.dataset.target); // 从data-target取目标数字
    const display = el.dataset.unit || '';    // 从data-unit取显示文本
    if (!isNaN(target)) {
      animateCounter(el, target, display);
    }
  });
});


// 页面加载时检查
window.addEventListener('load', initCounter);
// 滚动时检查
window.addEventListener('scroll', initCounter);

document.addEventListener('DOMContentLoaded', function() {
  // 等待100ms，确保所有DOM（包括复杂板块）都解析完成
  setTimeout(() => {
    // 栏目切换逻辑
    const tabItems = document.querySelectorAll('.tab-item');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabItems.forEach(item => {
      item.addEventListener('mouseover', function() {
        tabItems.forEach(tab => tab.classList.remove('active'));
        this.classList.add('active');
        
        const tabId = this.dataset.tab;
        tabPanels.forEach(panel => panel.classList.remove('active'));
        document.getElementById(tabId)?.classList.add('active'); // 加?避免找不到元素报错
      });
    });

    // 动态数字逻辑（保留）
    function animateCounter(element, targetNum, displayText = '', duration = 2000) {
      let current = 0;
      const step = targetNum / (duration / 16); 
      const timer = setInterval(() => {
        current += step;
        if (current >= targetNum) {
          clearInterval(timer);
          current = targetNum;
          element.textContent = displayText ? displayText : Math.floor(current);
        } else {
          element.textContent = Math.floor(current);
        }
      }, 16);
    }

    document.querySelectorAll('.counterDX').forEach(el => {
      const target = Number(el.dataset.target);
      const display = el.dataset.unit || '';
      if (!isNaN(target)) {
        animateCounter(el, target, display);
      }
    });
  }, 100); // 延迟100ms，适配复杂DOM加载
});