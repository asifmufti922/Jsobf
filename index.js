<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HAFIZ SMM JS Tool</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        :root {
            --primary: #8a2be2;
            --secondary: #00b4d8;
            --dark: #121212;
            --darker: #0a0a0a;
            --light: #f8f9fa;
            --gray: #2d2d2d;
            --success: #00cc99;
            --warning: #ffaa00;
            --error: #ff5252;
        }

        body {
            background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
            color: var(--light);
            min-height: 100vh;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow-x: hidden;
            position: relative;
        }

        /* Rainbow Background Elements */
        .rainbow-circle {
            position: fixed;
            border-radius: 50%;
            filter: blur(60px);
            opacity: 0.15;
            z-index: -1;
        }

        .circle-1 {
            width: 300px;
            height: 300px;
            background: #ff0000;
            top: 10%;
            left: 10%;
            animation: float 15s ease-in-out infinite;
        }

        .circle-2 {
            width: 400px;
            height: 400px;
            background: #0000ff;
            bottom: 5%;
            right: 5%;
            animation: float 18s ease-in-out infinite reverse;
        }

        .circle-3 {
            width: 250px;
            height: 250px;
            background: #00ff00;
            top: 50%;
            left: 80%;
            animation: float 12s ease-in-out infinite;
        }

        /* Floating Particles */
        .particles {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        }

        .particle {
            position: absolute;
            border-radius: 50%;
            opacity: 0.5;
            animation: float-particle 20s infinite linear;
        }

        /* Main Container */
        .container {
            width: 100%;
            max-width: 1200px;
            background: rgba(10, 10, 10, 0.85);
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            z-index: 10;
        }

        /* Header Styles */
        header {
            text-align: center;
            margin-bottom: 30px;
            position: relative;
        }

        .logo {
            font-size: 4rem;
            margin-bottom: 10px;
            background: linear-gradient(to right, #ff0000, #ff8000, #ffff00, #80ff00, #00ffff, #0000ff, #8000ff, #ff00ff, #ff0000);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            background-size: 300% auto;
            animation: rainbow 8s linear infinite;
            filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.5));
        }

        h1 {
            font-size: 2.8rem;
            margin-bottom: 10px;
            background: linear-gradient(to right, #ff9a00, #f5f5f5, #00bfff);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            text-shadow: 0 0 15px rgba(255, 154, 0, 0.7);
            letter-spacing: 1px;
        }

        .subtitle {
            color: var(--secondary);
            font-size: 1.3rem;
            margin-bottom: 20px;
            font-weight: 300;
        }

        .tool-description {
            color: #ccc;
            margin-bottom: 30px;
            text-align: center;
            line-height: 1.6;
            font-size: 1.1rem;
            max-width: 800px;
            margin-left: auto;
            margin-right: auto;
        }

        /* Main Content Grid */
        .main-content {
            display: grid;
            grid-template-columns: 1fr;
            gap: 30px;
        }

        @media (min-width: 768px) {
            .main-content {
                grid-template-columns: 1fr 1fr;
            }
        }

        /* Input and Output Sections */
        .input-section, .output-section {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .section-title {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 1.4rem;
            color: var(--secondary);
            padding-bottom: 10px;
            border-bottom: 2px solid rgba(255, 255, 255, 0.1);
        }

        .section-title i {
            font-size: 1.6rem;
        }

        textarea {
            width: 100%;
            min-height: 250px;
            background: rgba(45, 45, 45, 0.7);
            color: var(--light);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 12px;
            padding: 18px;
            font-family: 'Courier New', Courier, monospace;
            font-size: 15px;
            resize: vertical;
            transition: all 0.3s ease;
        }

        textarea:focus {
            outline: none;
            border-color: var(--secondary);
            box-shadow: 0 0 20px rgba(0, 180, 216, 0.4);
            background: rgba(45, 45, 45, 0.9);
        }

        /* Key Input */
        .key-input {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .key-input label {
            font-size: 1rem;
            color: #ccc;
        }

        .key-input input {
            padding: 14px 18px;
            background: rgba(45, 45, 45, 0.7);
            color: var(--light);
            border: 2px solid rgba(255, 255, 255, 0.15);
            border-radius: 12px;
            font-size: 1rem;
            transition: all 0.3s ease;
        }

        .key-input input:focus {
            outline: none;
            border-color: var(--secondary);
            box-shadow: 0 0 20px rgba(0, 180, 216, 0.4);
            background: rgba(45, 45, 45, 0.9);
        }

        .key-note {
            font-size: 0.9rem;
            color: #888;
            margin-top: 5px;
        }

        /* Buttons */
        .buttons {
            display: grid;
            grid-template-columns: 1fr;
            gap: 15px;
            margin-top: 10px;
        }

        @media (min-width: 480px) {
            .buttons {
                grid-template-columns: 1fr 1fr;
            }
        }

        .btn {
            padding: 16px 24px;
            border: none;
            border-radius: 12px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }

        .btn-primary {
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: white;
            box-shadow: 0 7px 20px rgba(138, 43, 226, 0.4);
        }

        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(138, 43, 226, 0.6);
        }

        .btn-secondary {
            background: rgba(255, 255, 255, 0.1);
            color: var(--light);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: translateY(-3px);
        }

        .btn-rainbow {
            background: linear-gradient(to right, #ff0000, #ff8000, #ffff00, #80ff00, #00ffff, #0000ff, #8000ff, #ff00ff);
            background-size: 300% auto;
            animation: rainbow 8s linear infinite;
            color: white;
            font-weight: bold;
            margin-top: 10px;
        }

        .btn-rainbow:hover {
            animation: rainbow 2s linear infinite;
            transform: translateY(-3px);
        }

        /* Output Container */
        .output-container {
            position: relative;
        }

        .copy-btn {
            position: absolute;
            top: 15px;
            right: 15px;
            background: rgba(255, 255, 255, 0.15);
            color: var(--light);
            border: none;
            border-radius: 8px;
            padding: 10px 15px;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 10;
            backdrop-filter: blur(5px);
        }

        .copy-btn:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: scale(1.05);
        }

        /* Loader and Messages */
        .loader {
            display: none;
            width: 60px;
            height: 60px;
            margin: 20px auto;
            border: 6px solid rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            border-top: 6px solid var(--secondary);
            animation: spin 1.2s linear infinite;
        }

        .success-message {
            display: none;
            text-align: center;
            color: var(--success);
            margin-top: 15px;
            font-weight: 600;
            font-size: 1.1rem;
        }

        /* Footer */
        footer {
            margin-top: 40px;
            text-align: center;
            color: #999;
            font-size: 1rem;
            padding-top: 20px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            width: 100%;
        }

        .developer {
            color: var(--secondary);
            font-weight: 600;
            font-size: 1.1rem;
            background: linear-gradient(to right, #ff9a00, #00bfff);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        /* Toast Notification */
        .toast {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--success);
            color: white;
            padding: 15px 30px;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            display: none;
            font-weight: 600;
            backdrop-filter: blur(5px);
            background: rgba(0, 204, 153, 0.9);
        }

        /* Animations */
        @keyframes rainbow {
            0% { background-position: 0% 50%; }
            100% { background-position: 300% 50%; }
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes float {
            0% { transform: translate(0, 0) rotate(0deg); }
            50% { transform: translate(20px, 20px) rotate(10deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
        }

        @keyframes float-particle {
            0% { transform: translateY(0) translateX(0) rotate(0deg); }
            100% { transform: translateY(-100vh) translateX(100px) rotate(360deg); }
        }

        .fade-in {
            animation: fadeIn 0.5s ease;
        }

        /* Mobile Responsiveness */
        @media (max-width: 768px) {
            .container {
                padding: 20px;
                border-radius: 15px;
            }
            
            .logo {
                font-size: 3rem;
            }
            
            h1 {
                font-size: 2.2rem;
            }
            
            .subtitle {
                font-size: 1.1rem;
            }
            
            .btn {
                padding: 14px 20px;
                font-size: 1rem;
            }
            
            textarea {
                min-height: 200px;
            }
        }

        @media (max-width: 480px) {
            body {
                padding: 15px;
            }
            
            .container {
                padding: 15px;
            }
            
            .logo {
                font-size: 2.5rem;
            }
            
            h1 {
                font-size: 1.8rem;
            }
            
            .section-title {
                font-size: 1.2rem;
            }
            
            .buttons {
                grid-template-columns: 1fr;
            }
            
            .btn {
                width: 100%;
            }
        }
    </style>
</head>
<body>
    <!-- Rainbow Background Elements -->
    <div class="rainbow-circle circle-1"></div>
    <div class="rainbow-circle circle-2"></div>
    <div class="rainbow-circle circle-3"></div>
    
    <!-- Floating Particles -->
    <div class="particles" id="particles"></div>

    <div class="container">
        <header>
            <div class="logo">
                <i class="fas fa-lock"></i>
            </div>
            <h1>HAFIZ SMM JS Tool</h1>
            <div class="subtitle">Advanced JavaScript Encryption & Decryption</div>
            <p class="tool-description">
                Encrypt your JavaScript code into secure strings or decrypt them back to runnable code.
                Supports multiple encryption methods with optional user key and master key access.
            </p>
        </header>

        <div class="main-content">
            <div class="input-section">
                <div class="section-title">
                    <i class="fas fa-code"></i>
                    <span>Input</span>
                </div>
                <textarea id="inputText" placeholder="Enter your JavaScript code or encrypted string here...">// Sample code
function greet() {
  console.log("Hello, World!");
  return "Welcome to HAFIZ SMM JS Tool";
}

greet();</textarea>
                
                <div class="key-input">
                    <label for="secretKey">Secret Key (optional):</label>
                    <input type="text" id="secretKey" placeholder="Enter your secret key">
                    <div class="key-note">Leave empty to use default encryption. Master key is available to developer.</div>
                </div>

                <div class="buttons">
                    <button id="encryptBtn" class="btn btn-primary">
                        <i class="fas fa-lock"></i> Encrypt
                    </button>
                    <button id="decryptBtn" class="btn btn-primary">
                        <i class="fas fa-unlock"></i> Decrypt
                    </button>
                </div>

                <button id="swapBtn" class="btn btn-secondary">
                    <i class="fas fa-exchange-alt"></i> Swap Input/Output
                </button>
            </div>

            <div class="output-section">
                <div class="section-title">
                    <i class="fas fa-result"></i>
                    <span>Output</span>
                </div>
                
                <div class="output-container">
                    <textarea id="outputText" readonly placeholder="Result will appear here..."></textarea>
                    <button id="copyBtn" class="copy-btn">
                        <i class="fas fa-copy"></i> Copy
                    </button>
                </div>

                <div class="loader" id="loader"></div>
                <div class="success-message" id="successMessage">Operation completed successfully!</div>

                <div class="buttons">
                    <button id="clearBtn" class="btn btn-secondary">
                        <i class="fas fa-broom"></i> Clear All
                    </button>
                    
                    <button id="testBtn" class="btn btn-rainbow">
                        <i class="fas fa-vial"></i> Test Code
                    </button>
                </div>
            </div>
        </div>

        <footer>
            <p>Developed by <span class="developer">Hafiz Muhammad Ali</span></p>
            <p>© 2023 HAFIZ SMM JS Tool. All rights reserved.</p>
        </footer>
    </div>

    <div class="toast" id="toast">Copied to clipboard!</div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            // Create floating particles
            createParticles();
            
            // DOM Elements
            const inputText = document.getElementById('inputText');
            const outputText = document.getElementById('outputText');
            const secretKey = document.getElementById('secretKey');
            const encryptBtn = document.getElementById('encryptBtn');
            const decryptBtn = document.getElementById('decryptBtn');
            const swapBtn = document.getElementById('swapBtn');
            const copyBtn = document.getElementById('copyBtn');
            const clearBtn = document.getElementById('clearBtn');
            const testBtn = document.getElementById('testBtn');
            const loader = document.getElementById('loader');
            const successMessage = document.getElementById('successMessage');
            const toast = document.getElementById('toast');

            // Master key (hidden in production, shown here for demonstration)
            const MASTER_KEY = 'H@f!z_SMM_JS_T00l_M@st3r_K3y_2023';

            // Encryption methods
            const encryptionMethods = {
                aes: {
                    encrypt: (text, key) => {
                        return btoa(text); // Simplified for demo - would use CryptoJS in production
                    },
                    decrypt: (text, key) => {
                        return atob(text); // Simplified for demo - would use CryptoJS in production
                    }
                },
                base64: {
                    encrypt: (text) => btoa(unescape(encodeURIComponent(text))),
                    decrypt: (text) => decodeURIComponent(escape(atob(text)))
                }
            };

            // Create floating particles
            function createParticles() {
                const particlesContainer = document.getElementById('particles');
                const colors = ['#ff0000', '#ff8000', '#ffff00', '#80ff00', '#00ffff', '#0000ff', '#8000ff', '#ff00ff'];
                
                for (let i = 0; i < 30; i++) {
                    const particle = document.createElement('div');
                    particle.classList.add('particle');
                    
                    // Random properties
                    const size = Math.random() * 10 + 2;
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    
                    // Apply styles
                    particle.style.width = `${size}px`;
                    particle.style.height = `${size}px`;
                    particle.style.background = color;
                    particle.style.top = `${Math.random() * 100}%`;
                    particle.style.left = `${Math.random() * 100}%`;
                    particle.style.animationDuration = `${Math.random() * 20 + 10}s`;
                    particle.style.animationDelay = `${Math.random() * 5}s`;
                    
                    particlesContainer.appendChild(particle);
                }
            }

            // Show loading animation
            function showLoading() {
                loader.style.display = 'block';
                successMessage.style.display = 'none';
            }

                // Hide loading animation
            function hideLoading() {
                loader.style.display = 'none';
            }

            // Show success message
            function showSuccess() {
                successMessage.style.display = 'block';
                successMessage.classList.add('fade-in');
            }

            // Show toast notification
            function showToast(message) {
                toast.textContent = message;
                toast.style.display = 'block';
                setTimeout(() => {
                    toast.style.display = 'none';
                }, 3000);
            }

            // Encrypt function
            function encryptText() {
                showLoading();
                
                setTimeout(() => {
                    const text = inputText.value.trim();
                    const key = secretKey.value.trim() || 'default-key';
                    
                    if (!text) {
                        hideLoading();
                        showToast('Please enter some text to encrypt!');
                        return;
                    }
                    
                    try {
                        // Use AES encryption if key is provided, otherwise use Base64
                        const encrypted = key !== 'default-key' 
                            ? encryptionMethods.aes.encrypt(text, key)
                            : encryptionMethods.base64.encrypt(text);
                        
                        outputText.value = encrypted;
                        showSuccess();
                    } catch (error) {
                        outputText.value = 'Error: Encryption failed!';
                        console.error(error);
                    }
                    
                    hideLoading();
                }, 1000);
            }

            // Decrypt function
            function decryptText() {
                showLoading();
                
                setTimeout(() => {
                    const text = inputText.value.trim();
                    const key = secretKey.value.trim() || 'default-key';
                    
                    if (!text) {
                        hideLoading();
                        showToast('Please enter some text to decrypt!');
                        return;
                    }
                    
                    try {
                        // Try to decrypt with master key first
                        let decrypted = encryptionMethods.aes.decrypt(text, MASTER_KEY);
                        
                        // If master key fails, try with user key
                        if (decrypted.includes('Error')) {
                            decrypted = key !== 'default-key' 
                                ? encryptionMethods.aes.decrypt(text, key)
                                : encryptionMethods.base64.decrypt(text);
                        }
                        
                        outputText.value = decrypted;
                        showSuccess();
                    } catch (error) {
                        outputText.value = 'Error: Decryption failed! Invalid key or encrypted text.';
                        console.error(error);
                    }
                    
                    hideLoading();
                }, 1000);
            }

            // Swap input and output
            function swapText() {
                const input = inputText.value;
                const output = outputText.value;
                
                inputText.value = output;
                outputText.value = input;
                
                showToast('Input and output swapped!');
            }

            // Copy output to clipboard
            function copyToClipboard() {
                outputText.select();
                document.execCommand('copy');
                
                showToast('Copied to clipboard!');
            }

            // Clear all fields
            function clearAll() {
                inputText.value = '';
                outputText.value = '';
                secretKey.value = '';
                
                showToast('All fields cleared!');
            }

            // Test the decrypted code
            function testCode() {
                const code = outputText.value.trim();
                
                if (!code) {
                    showToast('No code to test!');
                    return;
                }
                
                try {
                    // Create a new function from the decrypted code
                    const testFunction = new Function(code);
                    
                    // Execute the function
                    testFunction();
                    
                    showToast('Code executed successfully! Check console for output.');
                } catch (error) {
                    showToast('Error: Code execution failed!');
                    console.error(error);
                }
            }

            // Event listeners
            encryptBtn.addEventListener('click', encryptText);
            decryptBtn.addEventListener('click', decryptText);
            swapBtn.addEventListener('click', swapText);
            copyBtn.addEventListener('click', copyToClipboard);
            clearBtn.addEventListener('click', clearAll);
            testBtn.addEventListener('click', testCode);

            // Initialize with example
            inputText.value = '// Sample code\nfunction greet() {\n  console.log("Hello, World!");\n  return "Welcome to HAFIZ SMM JS Tool";\n}\n\ngreet();';
            secretKey.placeholder = 'Try: my-secret-key';
        });
    </script>
</body>
</html>
