document.getElementById('solarLeadForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    // Active WhatsApp business number (country code 91 + 10 digits, no '+' or spaces)
    const companyWhatsApp = '916374252280';

    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    const leadData = {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        city: document.getElementById('city').value.trim(),
        systemType: document.getElementById('systemType').value,
        billAmount: document.getElementById('billAmount').value.trim()
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Opening WhatsApp...';

    // 1. Send lead to Node.js backend for backup logging
    try {
        await fetch('/api/lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(leadData)
        });
    } catch (err) {
        console.warn('Backend log skipped:', err);
    }

    // 2. Format WhatsApp message
    const message =
        `Hello *Solar Junction (S.J Enterprises)*! ☀️\n` +
        `I am interested in a solar installation.\n\n` +
        `*Name:* ${leadData.name}\n` +
        `*Phone:* ${leadData.phone}\n` +
        `*City:* ${leadData.city}\n` +
        `*System Type:* ${leadData.systemType}\n` +
        `*Avg. Monthly Bill:* ₹${leadData.billAmount}\n\n` +
        `Please share a quote and site survey details.`;

    const whatsappURL = `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(message)}`;

    // 3. Open WhatsApp in a new tab
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

    formStatus.textContent = 'Thank you! Redirecting to WhatsApp with your details...';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Details via WhatsApp 💬';
});

// Auto-change all photos from images/installation/ every 3 seconds with customer feedback
(function () {
    const imgEl = document.getElementById('galleryImage');
    const captionEl = document.getElementById('galleryCaption');
    if (!imgEl || !captionEl) return;

    const feedbackCaptions = [
        '⭐⭐⭐⭐⭐ "Very neat rooftop work and quick net-metering approval. Our EB bill dropped drastically!"',
        '⭐⭐⭐⭐⭐ "Solar Junction handled the entire PM Surya Ghar subsidy paperwork smoothly. Highly recommended!"',
        '⭐⭐⭐⭐⭐ "Strong mounting structure and on-time installation. Great support from the S.J Enterprises team."',
        '⭐⭐⭐⭐⭐ "Best decision for our home. Zero stress during installation and the subsidy was credited directly."',
        '⭐⭐⭐⭐⭐ "Professional wiring and quality panels. They explained everything clearly from day one."',
        '⭐⭐⭐⭐⭐ "Installed a hybrid system for our commercial space—clean finish and reliable power backup."',
        '⭐⭐⭐⭐⭐ "Prompt site survey, honest pricing, and smooth execution from start to finish."',
        '⭐⭐⭐⭐⭐ "Our electricity bill is near zero now. Really happy with the panel quality and workmanship."',
        '⭐⭐⭐⭐⭐ "Very polite and knowledgeable engineers. They completed the whole setup right on schedule."',
        '⭐⭐⭐⭐⭐ "Hassle-free documentation and quick inspection clearance. Truly a trustworthy solar vendor."',
        '⭐⭐⭐⭐⭐ "Excellent after-sales service and responsive team whenever we have a question."',
        '⭐⭐⭐⭐⭐ "Clean terrace layout with sturdy weather-resistant framing. Looks very professional."',
        '⭐⭐⭐⭐⭐ "Smooth experience getting our government subsidy processed without running around."',
        '⭐⭐⭐⭐⭐ "Reliable daytime power generation even on partly cloudy days. Great value for money."',
        '⭐⭐⭐⭐⭐ "Top-notch installation quality and genuine MNRE-approved components. Very satisfied!"'
    ];

    const images = [
        'images/installation/2.png',
        'images/installation/3.png',
        'images/installation/4.png',
        'images/installation/5.png',
        'images/installation/6.png',
        'images/installation/7.jpeg',
        'images/installation/8.jpeg',
        'images/installation/9.jpeg',
        'images/installation/10.jpeg',
        'images/installation/12.jpeg',
        'images/installation/13.jpeg',
        'images/installation/14.jpeg',
        'images/installation/15.jpeg',
        'images/installation/16.jpeg',
        'images/installation/18.jpeg',
        'images/installation/19.jpeg',
        'images/installation/20.jpeg',
        'images/installation/21.jpeg',
        'images/installation/23.jpeg',
        'images/installation/24.jpeg',
        'images/installation/25.jpeg',
        'images/installation/26.jpeg',
        'images/installation/27.jpeg',
        'images/installation/28.jpeg',
        'images/installation/29.jpeg',
        'images/installation/30.jpeg'
    ];

    imgEl.style.display = 'block';
    let currentIndex = 0;

    function showSlide(index) {
        currentIndex = (index + images.length) % images.length;
        imgEl.src = images[currentIndex];
        captionEl.textContent = feedbackCaptions[currentIndex % feedbackCaptions.length];

        // Preload the next image so transitions stay smooth
        const nextImg = new Image();
        nextImg.src = images[(currentIndex + 1) % images.length];

        // Trigger smooth fade animation
        const slide = imgEl.closest('.gallery-slide');
        if (slide) {
            slide.style.animation = 'none';
            slide.offsetHeight;
            slide.style.animation = 'fadeGallery 0.6s ease';
        }
    }

    imgEl.onerror = () => {
        console.warn('Skipped missing image:', imgEl.src);
    };

    showSlide(0);
    setInterval(() => showSlide(currentIndex + 1), 3000);
})();
// Interactive click-to-flip cards + auto-select matching system in quote form
(function () {
    const cards = document.querySelectorAll('.flip-card');
    const systemSelect = document.getElementById('systemType');

    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            const ctaLink = e.target.closest('.flip-cta');
            if (ctaLink) {
                // Pre-select the matching option in the Get Quote dropdown
                const title = card.querySelector('.flip-card-back h3')?.textContent.toLowerCase() || '';
                if (systemSelect) {
                    if (title.includes('on-grid')) systemSelect.value = 'On-Grid Solar';
                    else if (title.includes('hybrid')) systemSelect.value = 'Hybrid Solar';
                    else if (title.includes('pump')) systemSelect.value = 'Solar Water Pump';
                    else if (title.includes('water heating') || title.includes('off-grid')) systemSelect.value = 'Solar Water Heater';
                    else if (title.includes('street')) systemSelect.value = 'Solar Street Lights';
                }
                return;
            }

            const isAlreadyFlipped = card.classList.contains('flipped');
            // Close other flipped cards so only one stays open at a time
            cards.forEach(other => other.classList.remove('flipped'));
            if (!isAlreadyFlipped) {
                card.classList.add('flipped');
            }
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });
})();