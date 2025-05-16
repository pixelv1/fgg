document.addEventListener('DOMContentLoaded', () => {
    const verifyBtn = document.getElementById('verifyBtn');
    const codeInput = document.getElementById('codeInput');
    const statusElement = document.getElementById('status');

    // Format code input to uppercase
    codeInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase();
    });

    verifyBtn.addEventListener('click', async () => {
        try {
            const userId = getUserIdFromURL();
            const code = codeInput.value.trim();

            if (userId === 'unknown') {
                throw new Error('No user ID provided');
            }

            if (!code) {
                throw new Error('Please enter your verification code');
            }

            statusElement.textContent = 'Verifying...';
            statusElement.className = 'status';
            verifyBtn.disabled = true;
            codeInput.disabled = true;

            const response = await fetch('https://your-bot-name.your-username.repl.co/api/verify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId,
                    code
                })
            });

            let data;
            try {
                data = await response.json();
            } catch (e) {
                throw new Error('Invalid response from server');
            }

            if (data.success) {
                statusElement.textContent = '✅ Verification successful! You can now close this page.';
                statusElement.className = 'status success';
                verifyBtn.style.display = 'none';
            } else {
                throw new Error(data.error || 'Verification failed');
            }
        } catch (error) {
            statusElement.textContent = `❌ Error: ${error.message}`;
            statusElement.className = 'status error';
            verifyBtn.disabled = false;
            codeInput.disabled = false;
        }
    });

    function getUserIdFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('userId') || 'unknown';
    }
});
