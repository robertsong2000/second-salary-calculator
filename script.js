let salary = 0;
let perSecond = 0;
let totalEarned = 0;
let startTime = null;
let interval = null;
let milestones = [];
let nextMilestone = 100;

const WORK_HOURS_PER_DAY = 8;
const WORK_DAYS_PER_MONTH = 22;

function startCalculation() {
    const salaryInput = document.getElementById('salary');
    salary = parseFloat(salaryInput.value);
    
    if (isNaN(salary) || salary <= 0) {
        alert('请输入有效的月薪金额！');
        return;
    }
    
    // 计算每秒收入：月薪 / (22天 * 8小时 * 3600秒)
    perSecond = salary / (WORK_DAYS_PER_MONTH * WORK_HOURS_PER_DAY * 3600);
    
    document.getElementById('perSecond').textContent = `¥${perSecond.toFixed(4)}`;
    
    if (interval) {
        clearInterval(interval);
    }
    
    startTime = Date.now();
    totalEarned = 0;
    nextMilestone = 100;
    milestones = [];
    
    interval = setInterval(updateEarnings, 100);
    
    // 禁用输入和开始按钮
    salaryInput.disabled = true;
    event.target.disabled = true;
}

function updateEarnings() {
    if (!startTime) return;
    
    const elapsedMs = Date.now() - startTime;
    const elapsedSeconds = elapsedMs / 1000;
    
    // 更新累计收入
    totalEarned = elapsedSeconds * perSecond;
    document.getElementById('totalEarned').textContent = `¥${totalEarned.toFixed(2)}`;
    
    // 更新时间
    const hours = Math.floor(elapsedSeconds / 3600);
    const minutes = Math.floor((elapsedSeconds % 3600) / 60);
    const seconds = Math.floor(elapsedSeconds % 60);
    
    document.getElementById('workTime').textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // 检查是否达到里程碑
    checkMilestones();
    
    // 更新进度条
    updateProgress();
}

function checkMilestones() {
    while (totalEarned >= nextMilestone) {
        if (!milestones.includes(nextMilestone)) {
            milestones.push(nextMilestone);
            triggerMoneyRain(nextMilestone);
            
            // 添加震动效果
            document.body.classList.add('milestone-reached');
            setTimeout(() => {
                document.body.classList.remove('milestone-reached');
            }, 1000);
        }
        nextMilestone += 100;
    }
}

function triggerMoneyRain(amount) {
    const container = document.getElementById('moneyRainContainer');
    const moneySymbols = ['¥', '💰', '💵', '💸', '🤑', '💎'];
    
    // 创建多个金钱符号
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const money = document.createElement('div');
            money.className = 'money';
            money.textContent = moneySymbols[Math.floor(Math.random() * moneySymbols.length)];
            
            // 随机位置
            money.style.left = Math.random() * 100 + 'vw';
            money.style.top = '-50px';
            
            // 随机动画持续时间
            const duration = 2 + Math.random() * 3;
            money.style.animationDuration = duration + 's';
            
            // 随机大小
            const size = 20 + Math.random() * 20;
            money.style.fontSize = size + 'px';
            
            // 随机旋转
            money.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            container.appendChild(money);
            
            // 动画结束后移除元素
            setTimeout(() => {
                if (money.parentNode) {
                    money.parentNode.removeChild(money);
                }
            }, duration * 1000);
            
        }, i * 100);
    }
    
    // 显示恭喜消息
    showCongratulations(amount);
}

function showCongratulations(amount) {
    const congrats = document.createElement('div');
    congrats.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #FFD700, #FFA500);
        color: white;
        padding: 20px 40px;
        border-radius: 15px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 2000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        animation: fadeInOut 3s ease-in-out forwards;
    `;
    
    congrats.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 2rem; margin-bottom: 10px;">🎉</div>
            <div>恭喜！已赚取 ¥${amount}</div>
        </div>
    `;
    
    // 添加淡入淡出动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
            20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(congrats);
    
    setTimeout(() => {
        if (congrats.parentNode) {
            congrats.parentNode.removeChild(congrats);
        }
    }, 3000);
}

function updateProgress() {
    const progress = ((totalEarned % 100) / 100) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.round(progress) + '%';
}

function resetCalculation() {
    if (interval) {
        clearInterval(interval);
        interval = null;
    }
    
    salary = 0;
    perSecond = 0;
    totalEarned = 0;
    startTime = null;
    milestones = [];
    nextMilestone = 100;
    
    document.getElementById('salary').value = '';
    document.getElementById('salary').disabled = false;
    document.getElementById('perSecond').textContent = '¥0.0000';
    document.getElementById('totalEarned').textContent = '¥0.00';
    document.getElementById('workTime').textContent = '00:00:00';
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('progressText').textContent = '0%';
    
    // 重新启用开始按钮
    document.querySelector('button[onclick="startCalculation()"]').disabled = false;
    
    // 清除所有金钱雨元素
    const container = document.getElementById('moneyRainContainer');
    container.innerHTML = '';
}

// 键盘事件监听
document.addEventListener('DOMContentLoaded', function() {
    const salaryInput = document.getElementById('salary');
    
    salaryInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            startCalculation();
        }
    });
    
    // 添加一些交互效果
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// 添加一些额外的视觉效果
function addSparkles() {
    const sparkles = document.createElement('div');
    sparkles.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 999;
    `;
    
    for (let i = 0; i < 50; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: white;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: sparkle 3s linear infinite;
            animation-delay: ${Math.random() * 3}s;
        `;
        sparkles.appendChild(sparkle);
    }
    
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkle {
            0% { opacity: 0; transform: scale(0); }
            50% { opacity: 1; transform: scale(1); }
            100% { opacity: 0; transform: scale(0); }
        }
    `;
    document.head.appendChild(sparkleStyle);
    
    document.body.appendChild(sparkles);
}

// 页面加载完成后添加背景闪光效果
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addSparkles, 1000);
});