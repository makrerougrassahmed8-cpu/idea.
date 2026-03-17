// ── EmailJS send function ─────────────────────────────────
function sendMail() {
    var parms = {
        name:    document.getElementById("name").value,
        email:   document.getElementById("email").value,
        phone:   document.getElementById("phone").value,
        message: document.getElementById("message").value
    };

    const serviceID  = "service_gf881hs";
    const templateID = "template_bzoafcv";

    emailjs.send(serviceID, templateID, parms)
    .then(res => {
        document.getElementById("name").value    = "";
        document.getElementById("email").value   = "";
        document.getElementById("phone").value   = "";
        document.getElementById("message").value = "";
                showToast("✅ Your message sent successfully!");
        console.log(res);
    })
    .catch(err => {
        console.log(err);
        showToast("❌ Failed to send. Try again.");
    });
}

// ── Inputs & animations ───────────────────────────────────
const form   = document.querySelector('.information');
const inputs = form.querySelectorAll('input, textarea');
const btn    = document.querySelector('.btn-send');

inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform  = 'scale(1.01)';
        input.parentElement.style.transition = 'transform 0.2s ease';
    });
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
        validate(input);
    });
});

// ── Validation ────────────────────────────────────────────
function validate(input) {
    const val = input.value.trim();
    removeError(input);

    if (!val) {
        showError(input, 'This field is required');
        return false;
    }
    if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        showError(input, 'Enter a valid email address');
        return false;
    }
    if (input.type === 'number' && val.length < 8) {
        showError(input, 'Enter a valid phone number');
        return false;
    }

    showSuccess(input);
    return true;
}

function showError(input, message) {
    removeError(input);
    input.style.borderColor = '#ff6584';
    input.style.boxShadow   = '0 0 0 4px rgba(255,101,132,0.15)';

    const msg = document.createElement('span');
    msg.className   = 'error-msg';
    msg.textContent = '⚠ ' + message;
    msg.style.cssText = `
        color: #ff6584;
        font-size: 12px;
        margin-top: 5px;
        display: block;
        animation: fadeUp 0.3s ease;
    `;
    input.parentElement.appendChild(msg);
}

function showSuccess(input) {
    input.style.borderColor = '#4caf50';
    input.style.boxShadow   = '0 0 0 4px rgba(76,175,80,0.12)';
}

function removeError(input) {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
    const old = input.parentElement.querySelector('.error-msg');
    if (old) old.remove();
}

// ── Button click → validate then send ────────────────────
btn.addEventListener('click', () => {
    let allValid = true;

    inputs.forEach(input => {
        if (!validate(input)) allValid = false;
    });

    if (allValid) {
        sendMail();
    } else {
        btn.style.animation = 'shake 0.4s ease';
        setTimeout(() => btn.style.animation = '', 400);
    }
});

// ── Toast notification ────────────────────────────────────
function showToast(message) {
    const old = document.querySelector('.toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.className   = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #6c63ff;
        color: white;
        padding: 14px 24px;
        border-radius: 12px;
        font-size: 15px;
        font-family: 'DM Sans', sans-serif;
        box-shadow: 0 8px 30px rgba(108,99,255,0.4);
        animation: slideInRight 0.4s ease;
        z-index: 9999;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ── Inject keyframe animations ────────────────────────────
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%,100% { transform: translateX(0); }
        20%     { transform: translateX(-8px); }
        40%     { transform: translateX(8px); }
        60%     { transform: translateX(-5px); }
        80%     { transform: translateX(5px); }
    }
    @keyframes slideInRight {
        from { opacity: 0; transform: translateX(60px); }
        to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeOut {
        to { opacity: 0; transform: translateY(10px); }
    }
`;
document.head.appendChild(style);

// ── Social links ──────────────────────────────────────────
document.querySelectorAll('#sociel a').forEach(link => {
    link.addEventListener('click', e => {
        link.target = '_blank';
    });
});