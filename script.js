
    /* ==========================================================================
       DATA STRUCTURES & APPLICATION STATE
       ========================================================================== */

    // Master Resources Data (Compliant with plain text destination addresses)
    const masterResources = [
      {
        name: `PortSwigger Web Security Academy`,
        category: `labs`,
        cost: `100% Free`,
        tier: `Beginner to Expert`,
        domain: `portswigger.net/web-security`,
        desc: `The gold standard for web vulnerability practice. Over 200+ interactive labs covering SQLi, XSS, SSRF, authentication bypass, and race conditions directly created by the authors of Burp Suite.`
      },
      {
        name: `TryHackMe (Web Fundamentals & Networking)`,
        category: `labs`,
        cost: `Freemium`,
        tier: `Absolute Beginner`,
        domain: `tryhackme.com`,
        desc: `Gamified browser-based security training rooms. Complete "Web Application Basics", "What is Networking", and "Linux Fundamentals" rooms with built-in guided questions.`
      },
      {
        name: `OverTheWire Bandit`,
        category: `labs`,
        cost: `100% Free`,
        tier: `Beginner (Linux)`,
        domain: `overthewire.org/wargames/bandit`,
        desc: `SSH-based wargame comprising 34 progressive levels. Crucial for drilling terminal navigation, file inspection, piping, grep filtering, and basic shell scripting.`
      },
      {
        name: `Hack The Box (HTB Academy)`,
        category: `labs`,
        cost: `Freemium`,
        tier: `Intermediate to Advanced`,
        domain: `hackthebox.com`,
        desc: `Immersion penetration testing labs and vulnerable real-world machines. Ideal for pivoting from pure web flaws into full infrastructure and privilege escalation compromise.`
      },
      {
        name: `The Web Application Hacker's Handbook (WAHH)`,
        category: `books`,
        cost: `Reference Literature`,
        tier: `Essential Reading`,
        domain: `portswigger.net/wahh`,
        desc: `Authored by Dafydd Stuttard & Marcus Pinto. Universally acknowledged as the definitive bible of web application security architecture, methodologies, and defenses.`
      },
      {
        name: `Real-World Bug Hunting: A Field Guide`,
        category: `books`,
        cost: `Reference Literature`,
        tier: `Beginner to Intermediate`,
        domain: `nostarch.com/bughunting`,
        desc: `Written by Peter Yaworski. Dissects dozens of real disclosed bug bounty writeups step-by-step, showing how novice researchers discovered critical logic flaws on major platforms.`
      },
      {
        name: `The Hacker Playbook (Volumes 1, 2, 3)`,
        category: `books`,
        cost: `Reference Literature`,
        tier: `Intermediate`,
        domain: `thehackerplaybook.com`,
        desc: `By Peter Kim. Practical hands-on guides loaded with offensive methodologies, software setups, post-exploitation tactics, and enterprise penetration testing playbooks.`
      },
      {
        name: `W3Schools (Web Development Foundation)`,
        category: `learning`,
        cost: `100% Free`,
        tier: `Absolute Beginner`,
        domain: `w3schools.com`,
        desc: `Clean interactive documentation and sandboxes for HTML, CSS, JavaScript, PHP, Python, and SQL. Master the fundamentals before attempting offensive exploitation.`
      },
      {
        name: `Branch Education ("How Computers Work")`,
        category: `learning`,
        cost: `100% Free (YouTube)`,
        tier: `Foundation`,
        domain: `youtube.com/@BranchEducation`,
        desc: `Stunning 3D physical animations explaining how computer hardware executes instructions, RAM memory cycles, transistors, and motherboard bus communication.`
      },
      {
        name: `HackerOne Bug Bounty Platform`,
        category: `platforms`,
        cost: `100% Free to Join`,
        tier: `Live Targets`,
        domain: `hackerone.com`,
        desc: `The largest global bug bounty platform hosting enterprise programs from the US Department of Defense, Twitter, Shopify, and Uber. Features both VDPs and paid bounties.`
      },
      {
        name: `Bugcrowd Security Community`,
        category: `platforms`,
        cost: `100% Free to Join`,
        tier: `Live Targets`,
        domain: `bugcrowd.com`,
        desc: `Pioneering crowdsourced security platform hosting hundreds of active programs. Excellent ranking matrix, university programmes, and fast triage feedback.`
      },
      {
        name: `Intigriti (European Crowdsourced Security)`,
        category: `platforms`,
        cost: `100% Free to Join`,
        tier: `Live Targets`,
        domain: `intigriti.com`,
        desc: `Fast-growing European bug bounty platform with rigorous triage standards, monthly researcher challenges, and high-quality private targets.`
      }
    ];

    // Quiz Questions Data with detailed rationale
    const quizData = [
      {
        correctIndex: 1,
        explanation: `Correct! During the TCP 3-Way Handshake, the server responds to the client's SYN (Seq=X) with a SYN-ACK packet containing its own generated sequence number (Seq=Y) and an acknowledgement incremented to X+1.`
      },
      {
        correctIndex: 2,
        explanation: `Correct! In DOM-based XSS, the vulnerability exists entirely in client-side code where JavaScript reads untrusted data from a source (e.g., location.hash, document.referrer) and writes it to an execution sink (e.g., eval(), innerHTML) without server reflection.`
      },
      {
        correctIndex: 0,
        explanation: `Correct! In Blind SQL Injection, when responses are identical, an attacker can inject time-based delays such as SLEEP(5) or pg_sleep(5). If the response takes 5 seconds longer to return, the query execution is proven.`
      },
      {
        correctIndex: 1,
        explanation: `Correct! Insecure Direct Object Reference (IDOR) is a sub-class of Broken Access Control (OWASP #1) where changing an identifier parameter allows unauthorised access to records owned by another user without validation.`
      },
      {
        correctIndex: 2,
        explanation: `Correct! The link-local IPv4 address 169.254.169.254 is the standard link-local address queried by cloud instances (AWS, GCP, Azure, DigitalOcean) to retrieve IAM roles, temporary access keys, and host metadata.`
      },
      {
        correctIndex: 3,
        explanation: `Correct! Burp Suite Intruder's Cluster Bomb attack mode accepts multiple payload lists placed in multiple positions and calculates the complete Cartesian product (every possible combination), ideal for brute-forcing username/password pairs.`
      }
    ];

    // Application State
    let appState = {
      checkpoints: {},
      quizAnswers: {},
      dailyHabits: {},
      weeklyHours: 15
    };

    let currentResourceCategory = 'all';
    let handshakeStep = 0;

    /* ==========================================================================
       INITIALISATION & STATE PERSISTENCE
       ========================================================================== */
    window.addEventListener('DOMContentLoaded', async function() {
      // Render Resources
      renderResources();

      // Restore persisted state if available
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === 'function') {
          const saved = await window.notebookAppApi.getAppState();
          if (saved && typeof saved === 'object') {
            appState = Object.assign(appState, saved);
          }
        }
      } catch (err) {
        // Fallback: in-memory state used
      }

      // Restore DOM elements from state
      restoreCheckpointsUI();
      restoreQuizUI();
      restoreHabitsUI();
      restoreCalculatorUI();

      updateGlobalMetrics();

      // Initialise Lucide icons
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }

      // Notify app ready
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === 'function') {
          window.notebookAppApi.notifyAppReady();
        }
      } catch (err) {
        // Silent catch for sandbox environment
      }
    });

    async function persistState() {
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === 'function') {
          await window.notebookAppApi.setAppState(appState);
        }
      } catch (e) {
        // In-memory fallback
      }
    }

    /* ==========================================================================
       METRICS & HUD CALCULATIONS
       ========================================================================== */
    function updateGlobalMetrics() {
      // Total Checkpoints: 24 (6 months * 4)
      const cpKeys = Object.keys(appState.checkpoints);
      const cpCount = cpKeys.filter(k => appState.checkpoints[k] === true).length;
      
      const hudCpEl = document.getElementById('hud-checkpoints-val');
      if (hudCpEl) {
        hudCpEl.innerHTML = `${cpCount} <span class="unit">/ 24 complete</span>`;
      }

      // Total Quiz: 6
      const qKeys = Object.keys(appState.quizAnswers);
      let quizCorrectCount = 0;
      for (let i = 1; i <= 6; i++) {
        if (appState.quizAnswers[`q${i}`] === quizData[i - 1].correctIndex) {
          quizCorrectCount++;
        }
      }
      const hudQuizEl = document.getElementById('hud-quiz-val');
      if (hudQuizEl) {
        hudQuizEl.innerHTML = `${quizCorrectCount} <span class="unit">/ 6 solved</span>`;
      }

      // Total Habits: 6
      const hKeys = Object.keys(appState.dailyHabits);
      const habitCount = hKeys.filter(k => appState.dailyHabits[k] === true).length;
      const hudHabitEl = document.getElementById('hud-habits-val');
      if (hudHabitEl) {
        hudHabitEl.innerHTML = `${habitCount} <span class="unit">/ 6 habits</span>`;
      }

      // Overall Readiness Calculation:
      // Weight: Checkpoints = 55%, Quiz = 25%, Habits = 20%
      const cpScore = (cpCount / 24) * 55;
      const qScore = (quizCorrectCount / 6) * 25;
      const hScore = (habitCount / 6) * 20;
      const totalReadiness = Math.round(cpScore + qScore + hScore);

      const readinessValEl = document.getElementById('hud-readiness-val');
      if (readinessValEl) {
        readinessValEl.innerHTML = `${totalReadiness} <span class="unit">%</span>`;
      }

      const barEl = document.getElementById('hud-progress-bar');
      if (barEl) {
        barEl.style.width = `${totalReadiness}%`;
      }
    }

    /* ==========================================================================
       NAVIGATION & SCROLL
       ========================================================================== */
    function scrollToSection(id) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // Update active nav button
      const buttons = document.querySelectorAll('.portal-nav-btn');
      buttons.forEach(btn => btn.classList.remove('active'));
      const activeBtn = Array.from(buttons).find(b => b.getAttribute('onclick').includes(id));
      if (activeBtn) activeBtn.classList.add('active');
    }

    /* ==========================================================================
       STAGE SWITCHER & HANDSHAKE SIMULATION
       ========================================================================== */
    function switchStage(stageNum) {
      // Toggle tabs
      const tabBtns = document.querySelectorAll('.stage-tab-btn');
      tabBtns.forEach((btn, index) => {
        if (index + 1 === stageNum) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      // Toggle panels
      for (let i = 1; i <= 5; i++) {
        const p = document.getElementById(`stage-panel-${i}`);
        if (p) {
          if (i === stageNum) {
            p.classList.add('active');
          } else {
            p.classList.remove('active');
          }
        }
      }
    }

    function triggerHandshakeStep() {
      handshakeStep = (handshakeStep + 1) % 4;
      const clientNode = document.getElementById('sim-client-node');
      const serverNode = document.getElementById('sim-server-node');
      const textEl = document.getElementById('handshake-status-text');

      if (!textEl) return;

      if (handshakeStep === 1) {
        if (clientNode) clientNode.classList.add('active-node');
        if (serverNode) serverNode.classList.remove('active-node');
        textEl.innerHTML = `<span style="color:var(--secondary);font-weight:600;">[STEP 1: SYN SENT]</span> Client (192.168.1.105:51240) transmits TCP SYN packet (Seq=100) to Target Port 443. Client transitions to SYN_SENT state.`;
      } else if (handshakeStep === 2) {
        if (clientNode) clientNode.classList.remove('active-node');
        if (serverNode) serverNode.classList.add('active-node');
        textEl.innerHTML = `<span style="color:var(--primary);font-weight:600;">[STEP 2: SYN-ACK RECEIVED]</span> Server receives SYN, allocates socket buffers, and responds with SYN-ACK (Seq=300, Ack=101). Server enters SYN_RCVD state.`;
      } else if (handshakeStep === 3) {
        if (clientNode) clientNode.classList.add('active-node');
        if (serverNode) serverNode.classList.add('active-node');
        textEl.innerHTML = `<span style="color:var(--positive);font-weight:600;">[STEP 3: ACK SENT - ESTABLISHED]</span> Client acknowledges with ACK (Seq=101, Ack=301). Connection is now fully ESTABLISHED. TLS Handshake / HTTP communication commences!`;
      } else {
        if (clientNode) clientNode.classList.remove('active-node');
        if (serverNode) serverNode.classList.remove('active-node');
        textEl.innerHTML = `<span style="color:var(--on-surface-variant);">Status: Connection closed. Click "Step Packet" to initiate fresh 3-Way Handshake.</span>`;
      }
    }

    /* ==========================================================================
       CHECKPOINT CHECKLIST (ROADMAP)
       ========================================================================== */
    function toggleCheckpoint(id) {
      const chk = document.getElementById(id);
      if (!chk) return;

      chk.checked = !chk.checked;
      appState.checkpoints[id] = chk.checked;

      const parentLi = chk.closest('.checkpoint-item');
      if (parentLi) {
        if (chk.checked) {
          parentLi.classList.add('checked');
        } else {
          parentLi.classList.remove('checked');
        }
      }

      updateGlobalMetrics();
      persistState();
    }

    function restoreCheckpointsUI() {
      for (const [id, val] of Object.entries(appState.checkpoints)) {
        const chk = document.getElementById(id);
        if (chk) {
          chk.checked = val;
          const parentLi = chk.closest('.checkpoint-item');
          if (parentLi) {
            if (val) parentLi.classList.add('checked');
            else parentLi.classList.remove('checked');
          }
        }
      }
    }

    /* ==========================================================================
       EXPANDABLE KEY TERMINOLOGY
       ========================================================================== */
    function toggleTerm(id) {
      const card = document.getElementById(id);
      if (!card) return;
      card.classList.toggle('open');
    }

    function toggleAllTerms() {
      const cards = document.querySelectorAll('.term-card');
      const anyClosed = Array.from(cards).some(c => !c.classList.contains('open'));
      cards.forEach(c => {
        if (anyClosed) c.classList.add('open');
        else c.classList.remove('open');
      });
    }

    /* ==========================================================================
       QUIZ LOGIC
       ========================================================================== */
    function checkQuiz(qNum, selectedIndex) {
      const qIndex = qNum - 1;
      const qItem = quizData[qIndex];
      const cardEl = document.getElementById(`quiz-block-${qNum}`);
      if (!cardEl) return;

      const buttons = cardEl.querySelectorAll('.quiz-opt-btn');
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        btn.classList.remove('correct', 'wrong');
        if (idx === qItem.correctIndex) {
          btn.classList.add('correct');
        } else if (idx === selectedIndex) {
          btn.classList.add('wrong');
        }
      });

      const expEl = document.getElementById(`quiz-exp-${qNum}`);
      if (expEl) {
        expEl.style.display = 'block';
        if (selectedIndex === qItem.correctIndex) {
          expEl.innerHTML = `<strong style="color:var(--positive);">Correct!</strong> ${qItem.explanation}`;
        } else {
          expEl.innerHTML = `<strong style="color:var(--error);">Incorrect.</strong> ${qItem.explanation}`;
        }
      }

      appState.quizAnswers[`q${qNum}`] = selectedIndex;
      updateGlobalMetrics();
      persistState();
    }

    function restoreQuizUI() {
      for (let q = 1; q <= 6; q++) {
        if (appState.quizAnswers.hasOwnProperty(`q${q}`)) {
          const selectedIndex = appState.quizAnswers[`q${q}`];
          const qItem = quizData[q - 1];
          const cardEl = document.getElementById(`quiz-block-${q}`);
          if (!cardEl) continue;

          const buttons = cardEl.querySelectorAll('.quiz-opt-btn');
          buttons.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === qItem.correctIndex) {
              btn.classList.add('correct');
            } else if (idx === selectedIndex) {
              btn.classList.add('wrong');
            }
          });

          const expEl = document.getElementById(`quiz-exp-${q}`);
          if (expEl) {
            expEl.style.display = 'block';
            if (selectedIndex === qItem.correctIndex) {
              expEl.innerHTML = `<strong style="color:var(--positive);">Correct!</strong> ${qItem.explanation}`;
            } else {
              expEl.innerHTML = `<strong style="color:var(--error);">Incorrect.</strong> ${qItem.explanation}`;
            }
          }
        }
      }
    }

    /* ==========================================================================
       RESOURCE DIRECTORY FILTERING
       ========================================================================== */
    function renderResources() {
      const tbody = document.getElementById('resource-tbody');
      if (!tbody) return;

      const searchInput = document.getElementById('resource-search-input');
      const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

      const filtered = masterResources.filter(res => {
        const matchesCategory = (currentResourceCategory === 'all') || (res.category === currentResourceCategory);
        const matchesSearch = !query || 
          res.name.toLowerCase().includes(query) || 
          res.desc.toLowerCase().includes(query) || 
          res.domain.toLowerCase().includes(query) ||
          res.tier.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      });

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--on-surface-muted);">No matching resources discovered. Try adjusting your search query.</td></tr>`;
        return;
      }

      let html = '';
      filtered.forEach(res => {
        html += `
          <tr>
            <td>
              <strong style="color:var(--on-surface);display:block;margin-bottom:0.2rem;">${res.name}</strong>
              <button class="copy-domain-btn" onclick="copyText('${res.domain}', 'Domain ${res.domain} copied to clipboard!')">
                <i data-lucide="copy" style="width:12px;height:12px"></i> ${res.domain}
              </button>
            </td>
            <td><span class="term-tag-pill">${res.category.toUpperCase()}</span></td>
            <td><span style="color:var(--secondary);font-size:0.8rem;font-family:var(--font-label);">${res.cost}</span></td>
            <td><span style="font-size:0.82rem;color:var(--on-surface-variant);">${res.tier}</span></td>
            <td>
              <p style="font-size:0.82rem;line-height:1.5;margin-bottom:0.4rem;">${res.desc}</p>
            </td>
          </tr>
        `;
      });

      tbody.innerHTML = html;

      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    function setResourceCategory(cat) {
      currentResourceCategory = cat;
      const pills = document.querySelectorAll('.filter-pill');
      pills.forEach(p => {
        if (p.getAttribute('onclick').includes(cat)) {
          p.classList.add('active');
        } else {
          p.classList.remove('active');
        }
      });
      renderResources();
    }

    function filterResources() {
      renderResources();
    }

    /* ==========================================================================
       HABITS CHECKLIST & STUDY CALCULATOR
       ========================================================================== */
    function toggleHabit(id) {
      const chk = document.getElementById(id);
      if (!chk) return;

      chk.checked = !chk.checked;
      appState.dailyHabits[id] = chk.checked;

      const itemWrap = document.getElementById(`habit-item-${id.replace('h', '')}`);
      if (itemWrap) {
        if (chk.checked) itemWrap.classList.add('done');
        else itemWrap.classList.remove('done');
      }

      updateGlobalMetrics();
      persistState();
    }

    function resetDailyHabits() {
      for (let i = 1; i <= 6; i++) {
        appState.dailyHabits[`h${i}`] = false;
        const chk = document.getElementById(`h${i}`);
        if (chk) chk.checked = false;
        const itemWrap = document.getElementById(`habit-item-${i}`);
        if (itemWrap) itemWrap.classList.remove('done');
      }
      updateGlobalMetrics();
      persistState();
      showToast('Daily habits reset for a fresh discipline session.');
    }

    function restoreHabitsUI() {
      for (let i = 1; i <= 6; i++) {
        const id = `h${i}`;
        const val = appState.dailyHabits[id] || false;
        const chk = document.getElementById(id);
        if (chk) chk.checked = val;
        const itemWrap = document.getElementById(`habit-item-${i}`);
        if (itemWrap) {
          if (val) itemWrap.classList.add('done');
          else itemWrap.classList.remove('done');
        }
      }
    }

    function updateCalculator(val) {
      const hours = parseInt(val, 10);
      appState.weeklyHours = hours;

      const disp = document.getElementById('slider-hours-display');
      if (disp) disp.textContent = `${hours} Hours/wk`;

      // 360 total curriculum hours
      const totalWeeks = (360 / hours).toFixed(1);
      const scriptingHours = (hours * 0.25).toFixed(1);
      const labHours = (hours * 0.50).toFixed(1);
      const theoryHours = (hours * 0.25).toFixed(1);

      const elWeeks = document.getElementById('calc-weeks');
      const elScripting = document.getElementById('calc-scripting');
      const elLabs = document.getElementById('calc-labs');
      const elTheory = document.getElementById('calc-theory');
      const elAdvice = document.getElementById('calc-pace-advice');

      if (elWeeks) elWeeks.textContent = totalWeeks;
      if (elScripting) elScripting.textContent = `${scriptingHours}h`;
      if (elLabs) elLabs.textContent = `${labHours}h`;
      if (elTheory) elTheory.textContent = `${theoryHours}h`;

      if (elAdvice) {
        if (hours < 10) {
          elAdvice.textContent = `At ${hours} hours per week, pace is leisurely (${totalWeeks} weeks). Recommended to increase to at least 12–15 hours weekly for optimal retention.`;
        } else if (hours <= 20) {
          elAdvice.textContent = `At ${hours} hours per week, you are on the ideal balanced trajectory (${totalWeeks} weeks) to master all 6 roadmap phases with steady retention.`;
        } else {
          elAdvice.textContent = `At ${hours} hours per week, you are on an intensive boot-camp trajectory (${totalWeeks} weeks). Watch out for cognitive fatigue and maintain strict rest days.`;
        }
      }

      persistState();
    }

    function restoreCalculatorUI() {
      const slider = document.getElementById('weekly-hours-slider');
      if (slider && appState.weeklyHours) {
        slider.value = appState.weeklyHours;
        updateCalculator(appState.weeklyHours);
      }
    }

    /* ==========================================================================
       REPORT TEMPLATE GENERATOR
       ========================================================================== */
    function generateAndCopyReport() {
      const title = document.getElementById('rep-title')?.value || `Vulnerability Report`;
      const target = document.getElementById('rep-target')?.value || `target.com`;
      const vuln = document.getElementById('rep-vuln')?.value || `Broken Access Control`;
      const severity = document.getElementById('rep-severity')?.value || `High`;
      const desc = document.getElementById('rep-desc')?.value || `1. Steps to reproduce.`;

      const markdownReport = `### Summary
**Title:** ${title}
**Target Asset:** \`${target}\`
**Vulnerability Type:** ${vuln}
**Severity Rating:** ${severity}

### Description
A security flaw has been identified allowing unauthorised operation or data disclosure.

### Steps to Reproduce
${desc}

### Impact
An attacker can exploit this condition to compromise application integrity or expose confidential records without authorisation.

### Recommended Remediation
1. Enforce strict server-side authorization checks on all referenced object identifiers.
2. Ensure active session credentials validate ownership of the requested entity.
3. Apply least-privilege principles to underlying database and service accounts.`;

      copyText(markdownReport, 'Professional Markdown Report copied to clipboard!');
    }

    /* ==========================================================================
       UTILITIES & CLIPBOARD NOTIFICATIONS
       ========================================================================== */
    function copyText(text, successMsg) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg || 'Copied to clipboard');
      }).catch(() => {
        // Fallback for older browsers
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(successMsg || 'Copied to clipboard');
      });
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      const text = document.getElementById('toast-text');
      if (!toast || !text) return;

      text.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3200);
    }
  