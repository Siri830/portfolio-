/* ==========================================================================
   SIRIUS SOC DASHBOARD ENGINE - MASTER JS
   Author: Akkireddy Shireesha Reddy
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ---------------------------------------------------------
    // 1. DYNAMIC SYSTEM BOOT & LOADER LOGS
    // ---------------------------------------------------------
    const bootLogs = [
        "SIRIUS_CORE_INIT: Initializing defensive security frameworks...",
        "NET_SHIELD: Auditing active firewall network configurations... [OK]",
        "SIEM_ENGINE: Establishing data collection channels...",
        "INTELLIGENCE: Indexing threat databases and known vector definitions...",
        "DECOY_TRAP: Deploying honeypot systems on virtual subnets...",
        "DIAG_CHECK: Testing DNS resolution latency: 4.2ms... [NOMINAL]",
        "COMPUTE_STATE: Activating neural model AI cores...",
        "AUTHENTICATOR: Verifying security clearances for guest login...",
        "CLEARANCE: ACCESS_LEVEL_4 granted to guest user.",
        "SIRIUS_SOC_ONLINE: Systems fully synchronized. Loading Control Room dashboard."
    ];

    const logsContainer = document.getElementById("boot-logs");
    const progressFill = document.getElementById("progress-fill");
    const percentLabel = document.getElementById("loader-percent");
    const loaderWrapper = document.getElementById("loader-wrapper");
    const appContent = document.getElementById("app-content");

    let logIndex = 0;
    let currentPercent = 0;

    // Simulate logs printing out
    function printBootLog() {
        if (logIndex < bootLogs.length) {
            const span = document.createElement("span");
            span.innerHTML = `<span class="text-glow-cyan">[SYSTEM]</span> ` + bootLogs[logIndex];
            logsContainer.appendChild(span);
            logsContainer.scrollTop = logsContainer.scrollHeight;
            logIndex++;
            
            // Random interval to feel like real boot diagnostics
            setTimeout(printBootLog, 250 + Math.random() * 250);
        }
    }

    // Progress bar loader loop
    const loaderInterval = setInterval(() => {
        if (currentPercent < 100) {
            currentPercent += Math.floor(Math.random() * 4) + 1;
            if (currentPercent > 100) currentPercent = 100;
            
            progressFill.style.width = currentPercent + "%";
            percentLabel.textContent = currentPercent + "%";
        } else {
            clearInterval(loaderInterval);
            
            // Boot finished, transition layout
            setTimeout(() => {
                gsap.to(loaderWrapper, {
                    opacity: 0,
                    duration: 0.8,
                    onComplete: () => {
                        loaderWrapper.style.display = "none";
                        appContent.style.opacity = 1;
                        // Trigger animations and features on load
                        initThreeDGlobe();
                        initSIEMCharts();
                        initMatrixRain();
                        fetchGitHubData();
                        typeHeroHeadline();
                    }
                });
            }, 500);
        }
    }, 45);

    printBootLog();

    // ---------------------------------------------------------
    // 2. HERO SECTION TYPED HEADLINE
    // ---------------------------------------------------------
    function typeHeroHeadline() {
        new Typed("#typed-target", {
            strings: [
                "Monitoring Threats.",
                "Defending High-Exposure Networks.",
                "Securing Digital Infrastructure.",
                "SIEM Engineering Specialist.",
                "Mitigating Vulnerabilities."
            ],
            typeSpeed: 55,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            cursorChar: "_"
        });
    }

    // ---------------------------------------------------------
    // 3. MATRIX RAIN CANVAS BACKGROUND
    // ---------------------------------------------------------
    const matrixCanvas = document.getElementById("matrix-canvas");
    const ctx = matrixCanvas.getContext("2d");

    function initMatrixRain() {
        resizeMatrixCanvas();
        window.addEventListener("resize", resizeMatrixCanvas);

        const katakana = "010101010111000101001010101010101010101010010101010101010101010110101";
        const alphabet = katakana.split("");

        const fontSize = 12;
        let columns = matrixCanvas.width / fontSize;

        const rainDrops = [];
        for (let x = 0; x < columns; x++) {
            rainDrops[x] = 1;
        }

        function drawMatrix() {
            ctx.fillStyle = "rgba(5, 8, 22, 0.08)";
            ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

            // Matrix rain green/cyan colors
            ctx.fillStyle = "rgba(0, 229, 255, 0.35)";
            ctx.font = fontSize + "px monospace";

            for (let i = 0; i < rainDrops.length; i++) {
                const text = alphabet[Math.floor(Math.random() * alphabet.length)];
                ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

                if (rainDrops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                    rainDrops[i] = 0;
                }
                rainDrops[i]++;
            }
        }

        setInterval(drawMatrix, 35);
    }

    function resizeMatrixCanvas() {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
    }

    // ---------------------------------------------------------
    // 4. THREE.JS IMMERSIVE 3D GLOBE
    // ---------------------------------------------------------
    let scene, camera, renderer, globe, particlesMesh;
    const container = document.getElementById("three-container");

    function initThreeDGlobe() {
        if (!container) return;

        const width = container.clientWidth;
        const height = container.clientHeight;

        scene = new THREE.Scene();
        
        camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.z = 6.5;

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Holographic Globe wireframe sphere
        const geometry = new THREE.SphereGeometry(2, 28, 28);
        const material = new THREE.MeshBasicMaterial({
            color: 0x00e5ff,
            wireframe: true,
            transparent: true,
            opacity: 0.35
        });
        globe = new THREE.Mesh(geometry, material);
        scene.add(globe);

        // Core central threat hub glow
        const coreGeo = new THREE.SphereGeometry(1.6, 12, 12);
        const coreMat = new THREE.MeshBasicMaterial({
            color: 0x7b5cff,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        const coreGlobe = new THREE.Mesh(coreGeo, coreMat);
        globe.add(coreGlobe);

        // Floating dynamic satellite orbital particles
        const particlesCount = 120;
        const particlesGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i += 3) {
            // Generate coordinates spherical shell around the globe
            const u = Math.random();
            const v = Math.random();
            const theta = u * 2.0 * Math.PI;
            const phi = Math.acos(2.0 * v - 1.0);
            const r = 2.4 + Math.random() * 0.8; // Radius range

            positions[i] = r * Math.sin(phi) * Math.cos(theta);
            positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i + 2] = r * Math.cos(phi);
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.04,
            color: 0x00ff99,
            transparent: true,
            opacity: 0.8
        });

        particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        globe.add(particlesMesh);

        // Ambient Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        // Drag/touch mouse parallax controls
        let mouseX = 0, mouseY = 0;
        let targetX = 0, targetY = 0;

        window.addEventListener("mousemove", (e) => {
            mouseX = (e.clientX - window.innerWidth / 2) / 1000;
            mouseY = (e.clientY - window.innerHeight / 2) / 1000;
        });

        window.addEventListener("touchmove", (e) => {
            if (e.touches.length > 0) {
                mouseX = (e.touches[0].clientX - window.innerWidth / 2) / 1000;
                mouseY = (e.touches[0].clientY - window.innerHeight / 2) / 1000;
            }
        });

        // Resize behavior
        window.addEventListener("resize", () => {
            const w = container.clientWidth;
            const h = container.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        });

        // 3D Animation Loop
        function animate() {
            requestAnimationFrame(animate);

            globe.rotation.y += 0.0035;
            globe.rotation.x += 0.001;
            particlesMesh.rotation.y -= 0.005;

            // Parallax interpolation
            targetX += (mouseX - targetX) * 0.05;
            targetY += (mouseY - targetY) * 0.05;

            camera.position.x = targetX * 2.5;
            camera.position.y = -targetY * 2.5;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
        }

        animate();
    }

    // ---------------------------------------------------------
    // 5. SIEM DASHBOARD PACKET VOLUME CHARTS (CHART.JS)
    // ---------------------------------------------------------
    let packetsChart, radarChart;

    function initSIEMCharts() {
        const packetsCtx = document.getElementById("packetsChart");
        const vectorCtx = document.getElementById("vectorRadarChart");

        if (!packetsCtx || !vectorCtx) return;

        // Custom styling variables
        Chart.defaults.color = "#a8b3cf";
        Chart.defaults.font.family = "Rajdhani";
        Chart.defaults.font.size = 12;

        // Packet Volume Chart (Line chart with glowing effects)
        const timeLabels = ["11:45", "11:46", "11:47", "11:48", "11:49", "11:50", "11:51", "11:52"];
        const volumeData = [1240, 1480, 1310, 1590, 1680, 1420, 1850, 2150];

        packetsChart = new Chart(packetsCtx, {
            type: "line",
            data: {
                labels: timeLabels,
                datasets: [{
                    label: "Packets / sec Audited",
                    data: volumeData,
                    borderColor: "#00e5ff",
                    backgroundColor: "rgba(0, 229, 255, 0.05)",
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: "#00f7ff"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { grid: { color: "rgba(255,255,255,0.03)" } },
                    y: { grid: { color: "rgba(255,255,255,0.03)" } }
                }
            }
        });

        // Threat Vectors Radar Chart
        radarChart = new Chart(vectorCtx, {
            type: "radar",
            data: {
                labels: ["DDoS Vectors", "SQL Injection", "Malware Payload", "SSH Brute Force", "Phishing Audit", "Honeypot Decoy"],
                datasets: [{
                    label: "Mitigation ATT&CK Levels",
                    data: [85, 65, 80, 92, 70, 95],
                    borderColor: "#7b5cff",
                    backgroundColor: "rgba(123, 92, 255, 0.15)",
                    borderWidth: 2,
                    pointRadius: 3,
                    pointBackgroundColor: "#7b5cff"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    r: {
                        angleLines: { color: "rgba(255,255,255,0.05)" },
                        grid: { color: "rgba(255,255,255,0.05)" },
                        pointLabels: { color: "#a8b3cf", font: { size: 11 } },
                        ticks: { display: false }
                    }
                }
            }
        });

        // Dynamically push real-time threat counts and updates
        simulateSIEMDynamicStream();
    }

    // SIEM Real-time simulators
    function simulateSIEMDynamicStream() {
        const interceptedSpan = document.getElementById("stat-intercepted");
        const criticalSpan = document.getElementById("stat-critical");
        const honeypotSpan = document.getElementById("stat-honeypot");
        const tickerContainer = document.getElementById("ticker-scroll-feed");

        let baseIntercepted = 1429482;
        let criticalAlertsCount = 0;

        const threatEvents = [
            { type: "CRITICAL", msg: "IP 185.190.140.21 blocked. DDoS attack signature intercepted on Port 80." },
            { type: "WARN", msg: "SSH scan block. IP 45.22.14.99 blocked on Port 22 after 5 failed logins." },
            { type: "INFO", msg: "Honeypot node Hyderabad-Decoy-03 captured mock packet payload payload_bin_402." },
            { type: "WARN", msg: "SQL injection payload detected and sanitized on endpoint /api/user/query." },
            { type: "INFO", msg: "System audit: firewall gateway routing protocols synchronized with cloud gateway." }
        ];

        // Dynamic ticker alerts injector
        function injectTickerAlert(event) {
            const tickerItem = document.createElement("div");
            tickerItem.className = "ticker-item";
            
            let badgeStyle = "ticker-info";
            if (event.type === "CRITICAL") badgeStyle = "ticker-critical";
            if (event.type === "WARN") badgeStyle = "ticker-warn";

            tickerItem.innerHTML = `<span class="${badgeStyle}">[${event.type}]</span> ${event.msg}`;
            tickerContainer.appendChild(tickerItem);
            
            // Limit ticker size
            if (tickerContainer.children.length > 8) {
                tickerContainer.removeChild(tickerContainer.firstChild);
            }
        }

        // Initialize ticker feed
        threatEvents.forEach(injectTickerAlert);

        // Real-time counter ticks
        setInterval(() => {
            // Rapid ticks for intercepted threats
            baseIntercepted += Math.floor(Math.random() * 5) + 1;
            interceptedSpan.textContent = baseIntercepted.toLocaleString();

            // Slower threat alerts updates
            if (Math.random() > 0.85) {
                const randomEvent = threatEvents[Math.floor(Math.random() * threatEvents.length)];
                injectTickerAlert(randomEvent);
                
                if (randomEvent.type === "CRITICAL") {
                    criticalAlertsCount++;
                    criticalSpan.textContent = criticalAlertsCount;
                    criticalSpan.className = "stat-value text-glow-purple";
                    
                    // Reset to 0 after 6 seconds
                    setTimeout(() => {
                        criticalAlertsCount--;
                        if (criticalAlertsCount < 0) criticalAlertsCount = 0;
                        criticalSpan.textContent = criticalAlertsCount;
                    }, 6000);
                }

                // Randomize Honeypot loads
                honeypotSpan.textContent = (10 + Math.floor(Math.random() * 25)) + "%";

                // Update Line graph chart dynamic shifts
                if (packetsChart) {
                    const lastData = packetsChart.data.datasets[0].data;
                    lastData.shift();
                    lastData.push(1500 + Math.floor(Math.random() * 800));
                    packetsChart.update();
                }
            }
        }, 1200);
    }

    // ---------------------------------------------------------
    // 6. INTERACTIVE UNIX SHELL TERMINAL ENGINE
    // ---------------------------------------------------------
    const termInput = document.getElementById("terminal-input-field");
    const termOutput = document.getElementById("terminal-output-feed");

    const cmdResponses = {
        help: "SECURE COMMAND PORTAL PROCEDURES:<br>" +
              "  about     - Explains the background and dossier of the operative.<br>" +
              "  skills    - Lists all cybersecurity arsenal items and protocols map.<br>" +
              "  education - Displays University qualifications and timeline targets.<br>" +
              "  projects  - Summarizes architectural defense codes and automation builds.<br>" +
              "  resume    - Transmits download commands for Shireesha's official CV.<br>" +
              "  contact   - Emits secure routing links (Email, LinkedIn, GitHub).<br>" +
              "  clear     - Wipes the command line logs interface.<br>" +
              "  whoami    - Displays current session authority clearance.<br>" +
              "  hack      - TRIGGERS THE SIEM SECURITY DEFENSE INTEGRITY AUDIT SCAN.<br>" +
              "  neofetch  - Displays detailed visual statistics about the portfolio nodes.",
        whoami: "clearence: GUEST_SESSION_SECURE<br>" +
                "routing_node: Bengaluru-Core-H7<br>" +
                "target_operative: Akkireddy Shireesha Reddy<br>" +
                "clearance_access: Level 4 (SOC Operator)",
        about: "OPERATIVE NAME: Akkireddy Shireesha Reddy<br>" +
               "ROLE: Aspiring SOC Analyst / Cyber Defense Engineer<br>" +
               "MISSION: Defending network structures, tracing threat signatures, deploying honeypots, and hardening SIEM channels.<br>" +
               "EDUCATION: Pursuing CSE - Cybersecurity at Narasimha Reddy Engineering College (Graduation 2027).",
        skills: "CYBER COMPETE MAP:<br>" +
                "  - Splunk SIEM Log Parser: 85% [COMPETENT]<br>" +
                "  - Network Packet Auditing (Wireshark, Nmap): 80% [STABLE]<br>" +
                "  - Python Defensive Automation & Scripting: 80% [STABLE]<br>" +
                "  - Linux Kernel Hardening & SysAdmin: 85% [EXPERT]<br>" +
                "  - MITRE ATT&CK Mitigation Vectors: 80% [COMPETENT]<br>" +
                "  - Azure Sentinel Cloud Defense: 70% [INTERMEDIATE]",
        education: "ACADEMIC TIMELINE:<br>" +
                   "  - [B.Tech CSE - CYBERSECURITY] (2023 - 2027)<br>" +
                   "    Narasimha Reddy Engineering College<br>" +
                   "    Rigorous studies in Cryptography, Security Audits, Network Topologies, OS structures.<br>" +
                   "  - [Security Dashboard Labs - Bangalore Node] (2025 - Present)<br>" +
                   "    Building customized log analysers and port listeners.",
        projects: "ARCHITECTED PROJECT VAULTS:<br>" +
                  "  1. Automated SIEM Log Parser (Python, RegEx, SSH logs)<br>" +
                  "  2. Network Packet Sniffer Analyzer (Python, Scapy, Wireshark payload analysis)<br>" +
                  "  3. SSH Interactive Honeypot Trap (Bash scripting, SQLite database threat tracking)",
        resume: "EMITTING CV TRANSMISSION COMMANDS:<br>" +
                "  - Transmitting Shireesha_Reddy_Resume.pdf to your host container... [DONE]<br>" +
                "  - Resume Link: <a href='mailto:akkireddyshireesha@gmail.com' style='color:#00e5ff;text-decoration:underline;'>Request Direct Resume PDF via Email</a>",
        contact: "ROUTING CHANNELS TABLE:<br>" +
                 "  - EMAIL: <a href='mailto:akkireddyshireesha@gmail.com' style='color:#00e5ff;'>akkireddyshireesha@gmail.com</a><br>" +
                 "  - LINKEDIN: <a href='https://www.linkedin.com/in/akkireddy-shireesha-reddy-bb5b11301' target='_blank' style='color:#00e5ff;'>In/akkireddy-shireesha-reddy</a><br>" +
                 "  - GITHUB: <a href='https://github.com/Siri830' target='_blank' style='color:#00e5ff;'>@Siri830</a>",
        sudo: "SUDO PRIVILEGES VERIFICATION IN PROGRESS...<br>" +
              "<span class='terminal-error'>[ERROR] Root access blocked. Unauthorized access from your subnet. Security logs saved.</span>",
    };

    if (termInput) {
        termInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const rawCmd = termInput.value.trim();
                const cmd = rawCmd.toLowerCase();
                termInput.value = "";

                // Append user command
                const cmdLine = document.createElement("div");
                cmdLine.className = "terminal-line";
                cmdLine.innerHTML = `<span class="terminal-prompt">guest@sirius-soc:~$</span> <span class="terminal-user-cmd">${rawCmd}</span>`;
                termOutput.appendChild(cmdLine);

                // Create response
                const resLine = document.createElement("div");
                resLine.className = "terminal-line";

                if (cmd === "clear") {
                    termOutput.innerHTML = "";
                    return;
                }

                if (cmd === "hack") {
                    // Custom interactive hacker animation simulation!
                    resLine.innerHTML = "<span class='terminal-warning'>DEPLOYING SECURE PEN-TEST INTEGRITY SCAN ROUTINES...</span>";
                    termOutput.appendChild(resLine);
                    triggerHackTerminalSimulation();
                    return;
                }

                if (cmd === "neofetch") {
                    resLine.innerHTML = `
<pre style="color:#7b5cff; font-size:10px; line-height:1.2; float:left; margin-right:15px; margin-bottom:5px;">
   /\\_/\\
  ( o.o )
   &gt; ^ &lt;
 [SIRIUS_OS]
</pre>
<div style="float:left;">
  <strong>operative:</strong> Shireesha Reddy<br>
  <strong>clearance:</strong> Level 4 (SOC)<br>
  <strong>host:</strong> sirius-command-node-14<br>
  <strong>uptime:</strong> 100% Secure<br>
  <strong>college:</strong> Narasimha Reddy College<br>
  <strong>year:</strong> CSE-Cybersecurity 2027<br>
  <strong>shell:</strong> bash v5.24.0
</div>
<div style="clear:both;"></div>`;
                    termOutput.appendChild(resLine);
                    termOutput.scrollTop = termOutput.scrollHeight;
                    return;
                }

                if (cmdResponses[cmd]) {
                    resLine.innerHTML = cmdResponses[cmd];
                } else if (cmd !== "") {
                    resLine.innerHTML = `<span class="terminal-error">shell-sirius: command not found: '${rawCmd}'. Enter 'help' to audit options.</span>`;
                }

                termOutput.appendChild(resLine);
                termOutput.scrollTop = termOutput.scrollHeight;
            }
        });
    }

    // Trigger terminal security network port audit scans
    function triggerHackTerminalSimulation() {
        let count = 0;
        const totalSteps = 10;
        
        const scanSteps = [
            "  [01] Enumerating active local subnets...",
            "  [02] Found targets: IP 192.168.1.101, IP 192.168.1.244, IP 10.0.4.15",
            "  [03] Testing firewall ports: Port 80 (HTTP), Port 443 (HTTPS), Port 22 (SSH)...",
            "  [04] PORT 22 ACCESS: Filtered. Safeguarded via Knocker agent.",
            "  [05] Vulnerability checks: CVE-2024-MITIGATION... [SECURE]",
            "  [06] Testing Honeypot decoys redirection speed... [0.15ms]",
            "  [07] Querying SIEM log parser threshold limits... NOMINAL",
            "  [08] Network interface status: 0 packet leaks detected.",
            "  [09] Syncing with cloud central security logs engine...",
            "  [10] PEN-TEST REPORT: 0 critical flaws. Subnets fully sealed."
        ];

        const scanInterval = setInterval(() => {
            if (count < totalSteps) {
                const line = document.createElement("div");
                line.className = "terminal-line terminal-success";
                line.textContent = scanSteps[count];
                termOutput.appendChild(line);
                termOutput.scrollTop = termOutput.scrollHeight;
                count++;
            } else {
                clearInterval(scanInterval);
                const finalLine = document.createElement("div");
                finalLine.className = "terminal-line text-glow-green";
                finalLine.innerHTML = "<strong>&gt; SHIELD STATUS: INTEGRITY AUDIT COMPLETE (100% PROTECTED)</strong>";
                termOutput.appendChild(finalLine);
                termOutput.scrollTop = termOutput.scrollHeight;
            }
        }, 400);
    }

    // ---------------------------------------------------------
    // 7. GITHUB API - DYNAMIC INTEL RETRIEVAL
    // ---------------------------------------------------------
    function fetchGitHubData() {
        const username = "Siri830";
        const repoCountEl = document.getElementById("gh-repos");
        const followersEl = document.getElementById("gh-followers");
        const gistsEl = document.getElementById("gh-gists");
        const reposGrid = document.getElementById("gh-repos-grid");

        // Fetch User Info
        fetch(`https://api.github.com/users/${username}`)
            .then(res => {
                if (!res.ok) throw new Error("Gateway Offline");
                return res.json();
            })
            .then(data => {
                if (repoCountEl) repoCountEl.textContent = data.public_repos || "3";
                if (followersEl) followersEl.textContent = data.followers || "5";
                if (gistsEl) gistsEl.textContent = data.public_gists || "0";
            })
            .catch(() => {
                // Fallback offline statistics
                if (repoCountEl) repoCountEl.textContent = "6";
                if (followersEl) followersEl.textContent = "12";
                if (gistsEl) gistsEl.textContent = "0";
            });

        // Fetch Repos list
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`)
            .then(res => {
                if (!res.ok) throw new Error("Vault Offline");
                return res.json();
            })
            .then(repos => {
                if (!reposGrid) return;
                reposGrid.innerHTML = "";

                if (repos.length === 0) {
                    reposGrid.innerHTML = "<div class='repo-loading-text'>Operative's private archive contains only classified code bases.</div>";
                    return;
                }

                repos.forEach(repo => {
                    const card = document.createElement("div");
                    card.className = "gh-repo-card";
                    card.innerHTML = `
                        <h5>${repo.name}</h5>
                        <p>${repo.description || "Classified network defense utility program."}</p>
                        <div class="gh-repo-footer">
                            <span>★ ${repo.stargazers_count}</span>
                            <span>${repo.language || "Python"}</span>
                        </div>
                    `;
                    reposGrid.appendChild(card);
                });
            })
            .catch(() => {
                // Pre-populated local fallbacks if API is rate limited or user is offline in emulator
                if (!reposGrid) return;
                reposGrid.innerHTML = `
                    <div class="gh-repo-card">
                        <h5>SIEM-Log-Parser</h5>
                        <p>Automated logs ingestion analyzer written in Python mapping threat vectors.</p>
                        <div class="gh-repo-footer">
                            <span>★ 2</span>
                            <span>Python</span>
                        </div>
                    </div>
                    <div class="gh-repo-card">
                        <h5>Packet-Auditor</h5>
                        <p>Raw ethernet/wireless socket packet payload auditor with Wireshark mapping.</p>
                        <div class="gh-repo-footer">
                            <span>★ 1</span>
                            <span>Python</span>
                        </div>
                    </div>
                    <div class="gh-repo-card">
                        <h5>Honeypot-Redir</h5>
                        <p>Bash SSH decoy shell script cataloging credential vectors dynamically.</p>
                        <div class="gh-repo-footer">
                            <span>★ 0</span>
                            <span>Shell</span>
                        </div>
                    </div>
                    <div class="gh-repo-card">
                        <h5>Firewall-Policy-Config</h5>
                        <p>Hardened router access control policies for corporate subnets security maps.</p>
                        <div class="gh-repo-footer">
                            <span>★ 0</span>
                            <span>None</span>
                        </div>
                    </div>
                `;
            });
    }

    // ---------------------------------------------------------
    // 8. SECURE CONTACT FORM & TLS TRANSMISSION HANDSHAKE
    // ---------------------------------------------------------
    const contactForm = document.getElementById("secure-comms-form");
    const formSubmitBtn = document.getElementById("form-submit-btn");
    const formStatusBox = document.getElementById("form-status-box");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("form-name").value;
            const email = document.getElementById("form-email").value;
            const message = document.getElementById("form-message").value;

            // Trigger visual transmitting simulation
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ENGAGING TRANSMISSION...`;
            
            formStatusBox.style.display = "block";
            formStatusBox.style.color = "var(--accent-purple)";
            formStatusBox.innerHTML = `
                <span>// STEP 1: RESOLVING TARGET NODE GATEWAY... [OK]</span><br>
                <span>// STEP 2: HANDSHAKING KEY EXCHANGE (ECDHE-RSA-AES256)...</span>
            `;

            setTimeout(() => {
                formStatusBox.innerHTML += `<br><span>// STEP 3: ENCRYPTING MESSAGE PAYLOAD BLOCK... [OK]</span>`;
            }, 800);

            setTimeout(() => {
                formStatusBox.innerHTML += `<br><span style="color:var(--accent-green)">// STEP 4: TRANSMITTED SUCCESSFULLY via TLS GCM 256!</span>`;
                formStatusBox.style.color = "var(--accent-green)";
                
                // Clear fields
                document.getElementById("form-name").value = "";
                document.getElementById("form-email").value = "";
                document.getElementById("form-message").value = "";

                // Reset button
                formSubmitBtn.disabled = false;
                formSubmitBtn.innerHTML = `<i class="fa-solid fa-check"></i> PAYLOAD TRANSMITTED`;

                setTimeout(() => {
                    formSubmitBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> TRANSMIT PAYLOAD`;
                }, 3000);

            }, 2000);
        });
    }

    // ---------------------------------------------------------
    // 9. COGNITIVE CIPHER STREAM SCROLLER
    // ---------------------------------------------------------
    const cipherScroller = document.getElementById("cipher-text-scroller");
    if (cipherScroller) {
        const hexCodes = ["0x5F32", "0x2C4B", "0xAA88", "0xF001", "PORT_80", "TCP_ACK", "MITRE_M104", "SIEM_LOG", "SSH_ALERT", "DECOY_SYS", "IP_BAN", "SECURE_L4"];
        setInterval(() => {
            const code1 = hexCodes[Math.floor(Math.random() * hexCodes.length)];
            const code2 = hexCodes[Math.floor(Math.random() * hexCodes.length)];
            const val = Math.floor(Math.random() * 9999);
            cipherScroller.textContent = `// STREAM: ${code1} -> TARGET -> ${code2} (REG_${val}) :: MITIGATED: True`;
        }, 1500);
    }

    // ---------------------------------------------------------
    // 10. DECOY ALARM BUTTON TRIGGER (EASTER EGG)
    // ---------------------------------------------------------
    const decoyTrigger = document.getElementById("decoy-trigger");
    if (decoyTrigger) {
        decoyTrigger.addEventListener("click", () => {
            // Visual alert warning flash
            const originalBg = document.body.style.backgroundColor;
            document.body.style.backgroundColor = "rgba(255, 56, 56, 0.25)";
            
            // Add custom alert overlay
            const alertBox = document.createElement("div");
            alertBox.style.position = "fixed";
            alertBox.style.top = "50%";
            alertBox.style.left = "50%";
            alertBox.style.transform = "translate(-50%, -50%)";
            alertBox.style.background = "rgba(0,0,0,0.95)";
            alertBox.style.border = "2px solid #ff3838";
            alertBox.style.padding = "30px";
            alertBox.style.borderRadius = "10px";
            alertBox.style.zIndex = "100000";
            alertBox.style.textAlign = "center";
            alertBox.style.fontFamily = "var(--font-mono)";
            alertBox.style.boxShadow = "0 0 30px #ff3838";
            alertBox.innerHTML = `
                <i class="fa-solid fa-triangle-exclamation" style="font-size:48px;color:#ff3838;margin-bottom:15px;animation:textBlink 1s infinite"></i>
                <h3 style="color:#ffffff;font-size:22px;margin-bottom:10px;">DECOY INTRUSION SIMULATED</h3>
                <p style="color:#a8b3cf;font-size:13px;line-height:1.5;margin-bottom:20px;">Honeypot Decoy systems activated. Mock intruder IP redirected to secure sandbox environment.</p>
                <button id="close-decoy" class="btn btn-primary" style="background:#ff3838;box-shadow:none;">TERMINATE DECOY</button>
            `;
            document.body.appendChild(alertBox);

            document.getElementById("close-decoy").addEventListener("click", () => {
                document.body.style.backgroundColor = originalBg;
                document.body.removeChild(alertBox);
            });
        });
    }

    // ---------------------------------------------------------
    // 11. NAVBAR GLASS STICKY EFFECTS & SMOOTH NAV ACTIVE STATUS
    // ---------------------------------------------------------
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").slice(1) === currentSection) {
                link.classList.add("active");
            }
        });

        // Return to top button visibility toggle
        const backToTopBtn = document.getElementById("back-to-top-btn");
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        }
    });

    // Back to top button action
    const backToTopBtn = document.getElementById("back-to-top-btn");
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Mobile nav toggle
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            navMenu.classList.toggle("mobile-open");
            const isOpen = navMenu.classList.contains("mobile-open");
            mobileToggle.innerHTML = isOpen ? `<i class="fa-solid fa-xmark"></i>` : `<i class="fa-solid fa-bars"></i>`;
        });

        // Close mobile nav when clicking a link
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("mobile-open");
                mobileToggle.innerHTML = `<i class="fa-solid fa-bars"></i>`;
            });
        });
    }

    // ---------------------------------------------------------
    // 12. CUSTOM GLOWING MOUSE CURSOR ACTION
    // ---------------------------------------------------------
    const cursorOuter = document.getElementById("cursor-outer");
    const cursorInner = document.getElementById("cursor-inner");

    window.addEventListener("mousemove", (e) => {
        // Place custom cursor elements
        cursorOuter.style.left = e.clientX + "px";
        cursorOuter.style.top = e.clientY + "px";

        cursorInner.style.left = e.clientX + "px";
        cursorInner.style.top = e.clientY + "px";
    });

    // Add scale/glow changes when hovering interactive elements
    const interactables = document.querySelectorAll("a, button, input, textarea, .tool-tile, .gh-repo-card, .btn");
    interactables.forEach(item => {
        item.addEventListener("mouseenter", () => {
            cursorOuter.classList.add("custom-cursor-hover");
        });
        item.addEventListener("mouseleave", () => {
            cursorOuter.classList.remove("custom-cursor-hover");
        });
    });

    // Sync current time label (Dossier profile metadata)
    const currentGmtLabel = document.getElementById("current-gmt-time");
    if (currentGmtLabel) {
        const now = new Date();
        currentGmtLabel.textContent = now.toISOString().slice(0, 10) + " UTC";
    }

});
