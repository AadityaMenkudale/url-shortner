document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('url-form');
    const submitButton = document.getElementById('submit-button');
    const robot = document.querySelector('.robot');
    const packet = document.getElementById('url-packet');
    const machine = document.querySelector('.machine');
    const resultArea = document.getElementById('result-area');
    const urlInput = document.getElementById('url-input');
    const customCodeInput = document.getElementById('custom-code-input');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // --- Reset and prepare for animation ---
        submitButton.disabled = true;
        submitButton.textContent = 'Processing...';
        resultArea.classList.remove('visible');
        resultArea.innerHTML = '';
        robot.className = 'robot';
        packet.className = 'url-packet';
        machine.classList.remove('processing');

        // --- Start Animation Sequence ---
        // 1. Robot comes in with the URL packet
        setTimeout(() => {
            robot.classList.add('step1');
            packet.classList.add('step1');
        }, 100);

        // 2. Robot carries the packet to the machine
        setTimeout(() => {
            robot.classList.add('step2');
            packet.classList.add('step2');
        }, 2000);

        // 3. Packet goes into the machine and processing starts
        setTimeout(() => {
            packet.classList.add('step3');
            machine.classList.add('processing');
        }, 4000);

        // --- Send data to the server ---
        try {
            const response = await fetch('/api/shorten', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url: urlInput.value,
                    custom_code: customCodeInput.value
                })
            });
            const data = await response.json();

            // 4. Processing ends, robot leaves
            setTimeout(() => {
                machine.classList.remove('processing');
                robot.classList.add('step4');

                // 5. Display the result
                if (data.short_url) {
                    resultArea.innerHTML = `
                        <p class="success">Done! Your short URL is:</p>
                        <a href="${data.short_url}" target="_blank">${data.short_url}</a>
                    `;
                } else {
                    resultArea.innerHTML = `<p class="error">${data.error}</p>`;
                }
                resultArea.classList.add('visible');

                // --- Reset button ---
                submitButton.disabled = false;
                submitButton.textContent = 'Shorten!';
                form.reset();
            }, 6000);

        } catch (error) {
            console.error('Fetch error:', error);
            resultArea.innerHTML = `<p class="error">An unexpected error occurred!</p>`;
            resultArea.classList.add('visible');
            submitButton.disabled = false;
            submitButton.textContent = 'Shorten!';
        }
    });
});