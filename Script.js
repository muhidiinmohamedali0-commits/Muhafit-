// 1. Kala beddelidda Barnaamijyada (Tabs)
const tabButtons = document.querySelectorAll('.tab-btn');
const plans = document.querySelectorAll('.plan-section');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const planId = button.getAttribute('data-plan');

        plans.forEach(plan => plan.classList.remove('active'));
        tabButtons.forEach(btn => btn.classList.remove('active'));

        document.getElementById(planId).classList.add('active');
        button.classList.add('active');
    });
});

// 2. Xisaabinta BMI Calculator
const calcBmiBtn = document.getElementById('calc-bmi-btn');

if (calcBmiBtn) {
    calcBmiBtn.addEventListener('click', () => {
        const weight = parseFloat(document.getElementById('weight').value);
        const heightCm = parseFloat(document.getElementById('height').value);
        const resultBox = document.getElementById('bmi-result');

        if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
            resultBox.innerHTML = "<span style='color:#ff4d4d;'>Fadlan geli miisaan iyo dherer sax ah.</span>";
            return;
        }

        const heightM = heightCm / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);
        let status = "";

        if (bmi < 18.5) {
            status = "Miisaan hooseeya (Underweight) - Waxaad u baahan tahay Muscle Building & cunto nafaqo leh.";
        } else if (bmi < 25) {
            status = "Miisaan caadi ah (Normal) - Sii wad dadaalka, waxaad dooran kartaa Strength ama Muscle Building.";
        } else if (bmi < 30) {
            status = "Miisaan sare (Overweight) - Waxaad u baahan tahay Fat Loss & jimicsi joogto ah.";
        } else {
            status = "Cayil (Obese) - Bilow socod iyo barnaamijka Fat Loss oo tartiib tartiib ah.";
        }

        resultBox.innerHTML = `<strong>BMI-gaagu waa: <span style="color:#FFD700;">${bmi}</span></strong><br><small>${status}</small>`;
    });
}

// 3. Fududeynta Menu-ga (Active Link)
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(l => l.style.color = 'white');
        link.style.color = '#FFD700';
    });
});

// 4. Foomka Coaching-ka -> WhatsApp
const coachingForm = document.getElementById('whatsapp-coaching-form');
const whatsappNumber = '25261XXXXXXX'; // Ku beddel lambarkaaga rasmiga ah (iyadoo aan lahayn +)

if (coachingForm) {
    coachingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('client-name').value.trim();
        const goal = document.getElementById('client-goal').value;
        const time = document.getElementById('client-time').value;
        const notes = document.getElementById('client-notes').value.trim() || 'Ma jiro';

        const message =
            `Haye MUHIDFIT, waxaan rabaa coaching:\n` +
            `• Magaca: ${name}\n` +
            `• Hadafka: ${goal}\n` +
            `• Waqtiga: ${time}\n` +
            `• Faahfaahin: ${notes}`;

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    });
}

// 5. Xisaabiyaha Kalooriyada & Borotiinka (Mifflin-St Jeor)
const calorieForm = document.getElementById('calorie-calculator-form');

if (calorieForm) {
    calorieForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const gender = document.getElementById('cal-gender').value;
        const age = parseFloat(document.getElementById('cal-age').value);
        const weight = parseFloat(document.getElementById('cal-weight').value);
        const height = parseFloat(document.getElementById('cal-height').value);
        const activity = parseFloat(document.getElementById('cal-activity').value);
        const goal = document.getElementById('cal-goal').value;
        const resultBox = document.getElementById('calorie-result');

        if (!age || !weight || !height || age <= 0 || weight <= 0 || height <= 0) {
            resultBox.innerHTML = "<span style='color:#ff4d4d;'>Fadlan geli xog sax ah (da', miisaan, dherer).</span>";
            return;
        }

        const bmr = gender === 'male'
            ? (10 * weight) + (6.25 * height) - (5 * age) + 5
            : (10 * weight) + (6.25 * height) - (5 * age) - 161;

        let targetCalories = Math.round(bmr * activity);
        let goalLabel = 'Maintenance';

        if (goal === 'loss') {
            targetCalories = Math.max(1200, Math.round(targetCalories - 400));
            goalLabel = 'Fat Loss';
        } else if (goal === 'gain') {
            targetCalories = Math.round(targetCalories + 350);
            goalLabel = 'Muscle Gain';
        }

        const proteinGrams = Math.round(weight * (goal === 'gain' ? 1.8 : 1.6));

        resultBox.innerHTML = `
            <div class="calorie-summary">
                <div class="calorie-card">
                    <small>Kalooriyada Maalinlaha (${goalLabel})</small>
                    <strong>${targetCalories} kcal</strong>
                </div>
                <div class="calorie-card">
                    <small>Borotiinka Qiyaasta ah</small>
                    <strong>${proteinGrams}g / maalin</strong>
                </div>
            </div>
            <p class="nutrition-note">Waa qiyaas bilow ah; u beddel hadba sida uu jirkaagu uga falceliyo.</p>
        `;
    });
}
// 6. Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });
}

// 7. FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
        btn.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    }
});
// 8. Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}