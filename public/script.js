document.getElementById('solarLeadForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    // Update this with your active WhatsApp business number (country code 91 + 10 digits, no '+' or spaces)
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
