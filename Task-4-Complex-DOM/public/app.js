// State for Task 4 SPA
let isSignedUp = false;
let currentUsername = '';

// Views Definitions (Dynamic)
const getViews = () => ({
    home: `
        <div class="card">
            <h2>Welcome Home</h2>
            <p>This is a Single Page Application (SPA) built with Vanilla JS.</p>
            <p>Navigate to "Sign Up" to see complex form validation and dynamic DOM updates.</p>
        </div>
    `,
    signup: `
        <div class="card">
            <h2>Create an Account</h2>
            <form id="signup-form">
                <div class="form-group">
                    <label>Username</label>
                    <input type="text" id="username" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="password" required>
                    <div class="strength-meter-container">
                        <div id="strength-meter" class="strength-meter"></div>
                    </div>
                    <div id="strength-text" class="strength-text"></div>
                </div>
                <button type="submit" id="submit-btn" disabled style="opacity: 0.5; cursor: not-allowed;">Sign Up</button>
            </form>
        </div>
    `,
    dashboard: `
        <div class="card">
            <h2>Dashboard</h2>
            ${isSignedUp 
                ? `<p>Welcome back, <strong>${currentUsername}</strong>!</p>
                   <div style="margin-top:20px; padding:15px; background:#dbeafe; border-radius:8px; color:#1e40af; border:1px solid #bfdbfe;">
                       ✅ You have successfully passed the complex validation and triggered a dynamic DOM update without refreshing the page!
                   </div>`
                : `<p>You must sign up first to view data here.</p>`
            }
        </div>
    `
});

// Router Logic
function navigate(route) {
    const appContent = document.getElementById('app-content');
    appContent.innerHTML = getViews()[route] || getViews()['home'];

    // Reattach listeners if we navigated to signup
    if (route === 'signup') {
        attachValidationListeners();
    }
}

// Complex Password Validation
function attachValidationListeners() {
    const passwordInput = document.getElementById('password');
    const meter = document.getElementById('strength-meter');
    const text = document.getElementById('strength-text');
    const btn = document.getElementById('submit-btn');

    passwordInput.addEventListener('input', (e) => {
        const val = e.target.value;
        let score = 0;

        if (val.length > 5) score += 1;
        if (/[A-Z]/.test(val)) score += 1;
        if (/[0-9]/.test(val)) score += 1;
        if (/[^A-Za-z0-9]/.test(val)) score += 1;

        meter.className = 'strength-meter';
        
        if (val.length === 0) {
            text.textContent = '';
            btn.disabled = true;
            btn.style.opacity = '0.5';
            btn.style.cursor = 'not-allowed';
        } else if (score < 2) {
            meter.classList.add('weak');
            text.textContent = 'Weak (add numbers & uppercase)';
            text.style.color = '#ef4444';
            btn.disabled = true;
            btn.style.opacity = '0.5';
            btn.style.cursor = 'not-allowed';
        } else if (score === 2 || score === 3) {
            meter.classList.add('medium');
            text.textContent = 'Medium (add special characters)';
            text.style.color = '#eab308';
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
        } else {
            meter.classList.add('strong');
            text.textContent = 'Strong';
            text.style.color = '#22c55e';
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
        }
    });

    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Update state
        currentUsername = document.getElementById('username').value;
        isSignedUp = true;
        
        alert('Signed up successfully!');
        navigate('dashboard');
    });
}

// Navigation Listeners
document.querySelectorAll('.top-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const route = e.target.getAttribute('data-route');
        navigate(route);
    });
});

// Initialize
navigate('home');
