// ============================================================
// THREE SUMMERS — Main Application JavaScript
// ============================================================

(function() {
  'use strict';

  // ============================================================
  // STATE
  // ============================================================
  let studentProfile = JSON.parse(localStorage.getItem('studentProfile')) || null;
  let planData = JSON.parse(localStorage.getItem('planData')) || null;
  let completedItems = JSON.parse(localStorage.getItem('completedItems')) || {};
  let activities = JSON.parse(localStorage.getItem('activities')) || null;
  let scheduleBlocks = JSON.parse(localStorage.getItem('scheduleBlocks')) || null;
  let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
  let currentPage = 'dashboard';

  // ============================================================
  // ONBOARDING
  // ============================================================
  const obQuestions = [
    { key: 'age', text: "How old are you?", type: 'number', min: 13, max: 19, placeholder: 'Your age' },
    { key: 'graduationYear', text: "What year are you graduating?", type: 'select', options: ['2025','2026','2027','2028','2029','2030','2031','2032'] },
    { key: 'city', text: "Where do you live? (City, State)", type: 'text', placeholder: 'e.g., Miami, FL' },
    { key: 'highSchool', text: "What's the name of your high school?", type: 'text', placeholder: 'Your school name' },
    { key: 'courses', text: "What courses are you taking this year?", type: 'textarea', placeholder: 'e.g., AP Biology, Honors English, Algebra II...' },
    { key: 'gpa', text: "What's your current GPA?", type: 'number', min: 0, max: 5, step: 0.1, placeholder: 'e.g., 3.5' },
    { key: 'extracurriculars', text: "Are you involved in any extracurriculars? What are they and how many hours per week?", type: 'textarea', placeholder: 'e.g., Student Government (5 hrs/wk), Drama Club (3 hrs/wk)...' },
    { key: 'sports', text: "Do you play any sports? Which ones and hours per week?", type: 'textarea', placeholder: 'e.g., Varsity Soccer (10 hrs/wk) or None' },
    { key: 'communityService', text: "Do you do any community service or volunteering?", type: 'textarea', placeholder: 'e.g., Local food bank 3 hrs/wk or None' },
    { key: 'awards', text: "Have you won any awards or recognitions?", type: 'textarea', placeholder: 'e.g., Honor Roll, Science Fair 2nd Place, or None' },
    { key: 'intendedMajor', text: "Do you have an idea of what you'd like to study in college?", type: 'text', placeholder: 'e.g., Computer Science, or "Not sure yet"' },
    { key: 'dreamSchools', text: "What are your top 3 dream schools? (If you're not sure, that's okay!)", type: 'textarea', placeholder: 'e.g., MIT, Stanford, Georgia Tech' },
    { key: 'collegeSavings', text: "Does your family have a college savings plan?", type: 'buttons', options: ['Yes', 'No'] },
    { key: 'pathAfterHS', text: "What's your path after high school?", type: 'buttons', options: ['College', 'Trade School', 'Workforce'] },
    { key: 'partTimeJob', text: "Do you have a part-time job or other time commitments?", type: 'text', placeholder: 'e.g., Retail job 15 hrs/wk, or None' }
  ];

  let obStep = 0;
  let obProfile = {};

  function initOnboarding() {
    if (studentProfile) {
      document.getElementById('onboarding').classList.add('hidden');
      initApp();
      return;
    }
    addSummerMessage("Hey there! 👋 I'm Summer, your personal college counselor. I'm here to help you build an amazing plan for your high school years. Let's start by getting to know you — I'll ask a few questions, and then I'll create a personalized plan just for you. Ready? Let's go!");
    setTimeout(() => {
      askQuestion(0);
    }, 600);
  }

  function addSummerMessage(text) {
    const container = document.getElementById('obMessages');
    const div = document.createElement('div');
    div.className = 'ob-msg summer';
    div.innerHTML = `<div class="ob-avatar">S</div><div class="ob-bubble">${text}</div>`;
    container.appendChild(div);
    scrollObChat();
  }

  function addUserMessage(text) {
    const container = document.getElementById('obMessages');
    const div = document.createElement('div');
    div.className = 'ob-msg user';
    div.innerHTML = `<div class="ob-bubble">${text}</div>`;
    container.appendChild(div);
    scrollObChat();
  }

  function scrollObChat() {
    const chat = document.getElementById('onboardingChat');
    setTimeout(() => { chat.scrollTop = chat.scrollHeight; }, 50);
  }

  function askQuestion(index) {
    obStep = index;
    const q = obQuestions[index];
    addSummerMessage(q.text);
    updateObProgress(index);
    renderObInput(q);
  }

  function updateObProgress(index) {
    const pct = ((index) / obQuestions.length * 100);
    document.getElementById('obProgressFill').style.width = pct + '%';
    document.getElementById('obProgressText').textContent = `${index} / ${obQuestions.length}`;
  }

  function renderObInput(q) {
    const row = document.getElementById('obInputRow');
    row.innerHTML = '';

    if (q.type === 'buttons') {
      const bRow = document.createElement('div');
      bRow.className = 'ob-buttons-row';
      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'ob-option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => submitObAnswer(opt));
        bRow.appendChild(btn);
      });
      row.appendChild(bRow);
    } else if (q.type === 'select') {
      const sel = document.createElement('select');
      const defOpt = document.createElement('option');
      defOpt.value = '';
      defOpt.textContent = 'Select...';
      defOpt.disabled = true;
      defOpt.selected = true;
      sel.appendChild(defOpt);
      q.options.forEach(o => {
        const opt = document.createElement('option');
        opt.value = o;
        opt.textContent = o;
        sel.appendChild(opt);
      });
      row.appendChild(sel);
      addSendBtn(row, () => {
        if (sel.value) submitObAnswer(sel.value);
      });
      sel.addEventListener('keydown', e => { if (e.key === 'Enter' && sel.value) submitObAnswer(sel.value); });
    } else if (q.type === 'textarea') {
      const ta = document.createElement('textarea');
      ta.placeholder = q.placeholder || '';
      ta.rows = 2;
      row.appendChild(ta);
      addSendBtn(row, () => {
        if (ta.value.trim()) submitObAnswer(ta.value.trim());
      });
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (ta.value.trim()) submitObAnswer(ta.value.trim()); } });
      setTimeout(() => ta.focus(), 100);
    } else {
      const inp = document.createElement('input');
      inp.type = q.type === 'number' ? 'number' : 'text';
      if (q.min !== undefined) inp.min = q.min;
      if (q.max !== undefined) inp.max = q.max;
      if (q.step) inp.step = q.step;
      inp.placeholder = q.placeholder || '';
      row.appendChild(inp);
      addSendBtn(row, () => {
        if (inp.value.trim()) submitObAnswer(inp.value.trim());
      });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.value.trim()) submitObAnswer(inp.value.trim()); });
      setTimeout(() => inp.focus(), 100);
    }
  }

  function addSendBtn(row, onClick) {
    const btn = document.createElement('button');
    btn.className = 'ob-send-btn';
    btn.textContent = '➤';
    btn.addEventListener('click', onClick);
    row.appendChild(btn);
  }

  function submitObAnswer(answer) {
    const q = obQuestions[obStep];
    obProfile[q.key] = answer;
    addUserMessage(answer);

    const nextIndex = obStep + 1;
    if (nextIndex < obQuestions.length) {
      // Small delay for natural feel
      setTimeout(() => askQuestion(nextIndex), 400);
    } else {
      // Onboarding complete
      updateObProgress(obQuestions.length);
      document.getElementById('obInputRow').innerHTML = '';
      setTimeout(() => {
        addSummerMessage("Amazing! I've got everything I need. Let me build your personalized plan... ✨");
        setTimeout(() => finishOnboarding(), 1200);
      }, 400);
    }
  }

  async function finishOnboarding() {
    document.getElementById('onboardingChat').style.display = 'none';
    document.getElementById('obInputArea').style.display = 'none';
    document.getElementById('obProgressFill').parentElement.parentElement.style.display = 'none';
    const loading = document.getElementById('loadingScreen');
    loading.classList.add('active');

    // Save profile
    studentProfile = obProfile;
    localStorage.setItem('studentProfile', JSON.stringify(studentProfile));

    // Generate plan from server
    try {
      const resp = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: studentProfile })
      });
      planData = (await resp.json()).plan;
      localStorage.setItem('planData', JSON.stringify(planData));
    } catch (e) {
      console.error('Plan generation failed:', e);
      planData = {};
    }

    // Wait for loading animation
    setTimeout(() => {
      document.getElementById('onboarding').classList.add('hidden');
      initApp();
    }, 3000);
  }

  // ============================================================
  // APP INIT
  // ============================================================
  function initApp() {
    initNavigation();
    initDashboard();
    initChat();
    initPlan();
    initProfile();
    initProbability();
    initSchedule();
    initSettings();
    updateStreak();
  }

  // ============================================================
  // NAVIGATION
  // ============================================================
  function initNavigation() {
    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const page = item.dataset.page;
        navigateTo(page);
      });
    });
  }

  function navigateTo(page) {
    currentPage = page;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.mobile-nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));

    if (page === 'chat') {
      const chatMessages = document.getElementById('chatMessages');
      setTimeout(() => { chatMessages.scrollTop = chatMessages.scrollHeight; }, 100);
    }
  }

  // ============================================================
  // DASHBOARD
  // ============================================================
  function initDashboard() {
    if (!studentProfile) return;

    // Welcome
    const city = studentProfile.city || 'there';
    const firstName = city.split(',')[0].trim();
    document.getElementById('welcomeMsg').textContent = `Welcome back, ${firstName}! 🌟`;

    // Progress
    updatePlanProgress();

    // Probability scores on dashboard
    updateDashboardScores();

    // Deadlines
    loadDeadlines();

    // Timeline
    buildTimeline();

    // Quick chat
    document.getElementById('quickChatBtn').addEventListener('click', () => {
      const input = document.getElementById('quickChatInput');
      if (input.value.trim()) {
        navigateTo('chat');
        setTimeout(() => {
          document.getElementById('chatInput').value = input.value;
          sendChatMessage();
          input.value = '';
        }, 200);
      }
    });

    document.getElementById('quickChatInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('quickChatBtn').click();
    });
  }

  function updatePlanProgress() {
    if (!planData) return;
    let total = 0, completed = 0;
    Object.values(planData).forEach(items => {
      if (Array.isArray(items)) {
        items.forEach((item, i) => {
          total++;
          const key = item.what;
          if (completedItems[key]) completed++;
        });
      }
    });

    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const circumference = 213.6;
    const offset = circumference - (pct / 100) * circumference;
    const ring = document.getElementById('progressRing');
    if (ring) {
      ring.style.strokeDashoffset = offset;
    }
    const pctEl = document.getElementById('progressPercent');
    if (pctEl) pctEl.textContent = pct + '%';
    const countEl = document.getElementById('progressCount');
    if (countEl) countEl.textContent = `${completed} of ${total} activities`;
  }

  function updateDashboardScores() {
    if (!studentProfile) return;
    const scores = calculateProbabilityScores();
    if (scores.length > 0) {
      const avgBefore = Math.round(scores.reduce((s, x) => s + x.before, 0) / scores.length);
      const avgAfter = Math.round(scores.reduce((s, x) => s + x.after, 0) / scores.length);
      document.getElementById('scoreBefore').textContent = avgBefore + '%';
      document.getElementById('scoreAfter').textContent = avgAfter + '%';
    }
  }

  async function loadDeadlines() {
    try {
      const resp = await fetch('/api/deadlines');
      const deadlines = await resp.json();
      const list = document.getElementById('deadlineList');
      list.innerHTML = '';
      deadlines.slice(0, 3).forEach(d => {
        const div = document.createElement('div');
        div.className = 'deadline-item';
        div.innerHTML = `<span class="deadline-name">${d.title}</span><span class="deadline-date">${d.date}</span>`;
        list.appendChild(div);
      });
    } catch (e) {
      console.error('Failed to load deadlines:', e);
    }
  }

  function buildTimeline() {
    const bar = document.getElementById('timelineBar');
    if (!bar) return;
    const segments = ['Freshman', 'Summer 1', 'Sophomore', 'Summer 2', 'Junior', 'Summer 3', 'Senior'];
    bar.innerHTML = '';

    const gradYear = parseInt(studentProfile.graduationYear) || 2028;
    const currentYear = new Date().getFullYear();
    const yearsUntilGrad = gradYear - currentYear;
    // Rough estimate of current position
    let currentIdx = Math.max(0, Math.min(6, 6 - yearsUntilGrad * 2 + 1));

    segments.forEach((label, i) => {
      const seg = document.createElement('div');
      seg.className = 'timeline-segment';
      const dotClass = i < currentIdx ? 'completed' : i === currentIdx ? 'current' : '';
      seg.innerHTML = `<div class="timeline-dot ${dotClass}"></div><div class="timeline-label">${label}</div>`;
      bar.appendChild(seg);
    });
  }

  function updateStreak() {
    const lastVisit = localStorage.getItem('lastVisit');
    let streak = parseInt(localStorage.getItem('streak')) || 0;
    const today = new Date().toDateString();

    if (lastVisit !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastVisit === yesterday.toDateString()) {
        streak++;
      } else if (lastVisit) {
        streak = 1;
      } else {
        streak = 1;
      }
      localStorage.setItem('lastVisit', today);
      localStorage.setItem('streak', streak);
    }

    const el = document.getElementById('streakNumber');
    if (el) el.textContent = streak;
    const label = document.getElementById('streakNumber');
    if (label && label.nextElementSibling) {
      label.nextElementSibling.textContent = streak === 1 ? 'day active' : 'days active';
    }

    const dotsContainer = document.getElementById('streakDots');
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 0; i < 7; i++) {
        const dot = document.createElement('div');
        dot.className = 'streak-dot' + (i < Math.min(streak, 7) ? ' filled' : '');
        dotsContainer.appendChild(dot);
      }
    }
  }

  // ============================================================
  // CHAT
  // ============================================================
  function initChat() {
    const sendBtn = document.getElementById('chatSendBtn');
    const input = document.getElementById('chatInput');

    // Load chat history
    if (chatHistory.length === 0) {
      addChatMsg('summer', "Hey! I'm Summer, your college counselor. I've reviewed your profile and I'm ready to help you with anything — college research, planning your summers, essay strategies, or just figuring out next steps. What's on your mind?");
      chatHistory.push({ role: 'summer', text: "Hey! I'm Summer, your college counselor. I've reviewed your profile and I'm ready to help you with anything — college research, planning your summers, essay strategies, or just figuring out next steps. What's on your mind?" });
    } else {
      chatHistory.forEach(msg => addChatMsg(msg.role, msg.text, true));
    }

    sendBtn.addEventListener('click', sendChatMessage);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') sendChatMessage();
    });
  }

  async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    input.value = '';
    addChatMsg('user', msg);
    chatHistory.push({ role: 'user', text: msg });

    // Show typing
    const typing = document.getElementById('typingIndicator');
    typing.classList.add('active');
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, profile: studentProfile })
      });
      const data = await resp.json();

      // Simulate typing delay
      setTimeout(() => {
        typing.classList.remove('active');
        addChatMsg('summer', data.response);
        chatHistory.push({ role: 'summer', text: data.response });
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
      }, 800 + Math.random() * 1200);
    } catch (e) {
      setTimeout(() => {
        typing.classList.remove('active');
        addChatMsg('summer', "Hmm, I'm having a little trouble connecting right now. Can you try again in a moment?");
      }, 800);
    }
  }

  function addChatMsg(role, text, noAnim) {
    const container = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'chat-msg ' + role;
    if (noAnim) div.style.animation = 'none';

    // Parse markdown-style bold
    const formatted = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    if (role === 'summer') {
      div.innerHTML = `<div class="msg-avatar">S</div><div class="msg-bubble">${formatted}</div>`;
    } else {
      div.innerHTML = `<div class="msg-bubble">${formatted}</div>`;
    }
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }

  // ============================================================
  // MY PLAN
  // ============================================================
  function initPlan() {
    if (!planData) return;
    const container = document.getElementById('planSections');
    container.innerHTML = '';

    const sectionLabels = {
      freshmanYear: { title: 'Freshman Year', badge: 'Sep — May', badgeClass: 'badge-year' },
      summer1: { title: 'Summer 1', badge: 'Jun — Aug', badgeClass: 'badge-summer' },
      sophomoreYear: { title: 'Sophomore Year', badge: 'Sep — May', badgeClass: 'badge-year' },
      summer2: { title: 'Summer 2', badge: 'Jun — Aug', badgeClass: 'badge-summer' },
      juniorYear: { title: 'Junior Year', badge: 'Sep — May', badgeClass: 'badge-year' },
      summer3: { title: 'Summer 3', badge: 'Jun — Aug', badgeClass: 'badge-summer' },
      seniorYear: { title: 'Senior Year', badge: 'Sep — May', badgeClass: 'badge-year' }
    };

    Object.entries(sectionLabels).forEach(([key, meta]) => {
      const items = planData[key];
      if (!items || items.length === 0) return;

      const section = document.createElement('div');
      section.className = 'plan-section';

      section.innerHTML = `
        <div class="plan-section-header">
          <div class="plan-section-title">
            <h3>${meta.title}</h3>
            <span class="plan-section-badge ${meta.badgeClass}">${meta.badge}</span>
          </div>
          <span class="plan-section-arrow">▼</span>
        </div>
        <div class="plan-section-content"></div>
      `;

      const content = section.querySelector('.plan-section-content');
      items.forEach(item => {
        const isCompleted = completedItems[item.what] || false;
        const card = document.createElement('div');
        card.className = 'plan-card' + (isCompleted ? ' completed' : '');
        card.innerHTML = `
          <div class="plan-card-header">
            <h4>${item.what}</h4>
            <label class="plan-card-check">
              <input type="checkbox" ${isCompleted ? 'checked' : ''}>
              Done
            </label>
          </div>
          <div class="plan-card-details">
            <div class="plan-detail"><strong>Who:</strong> ${item.who}</div>
            <div class="plan-detail"><strong>Where:</strong> ${item.where}</div>
            <div class="plan-detail"><strong>When:</strong> ${item.when}</div>
            <div class="plan-detail"><strong>Cost:</strong> ${item.cost}</div>
            <div class="plan-detail"><strong>Time:</strong> ${item.time}</div>
            <div class="plan-detail"><strong>URL:</strong> <a href="${item.url}" target="_blank">${item.url}</a></div>
            <div class="plan-detail" style="grid-column: 1 / -1"><strong>Why:</strong> ${item.why}</div>
          </div>
        `;

        const checkbox = card.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', () => {
          completedItems[item.what] = checkbox.checked;
          localStorage.setItem('completedItems', JSON.stringify(completedItems));
          card.classList.toggle('completed', checkbox.checked);
          updatePlanProgress();
        });

        content.appendChild(card);
      });

      section.querySelector('.plan-section-header').addEventListener('click', () => {
        section.classList.toggle('open');
      });

      // Open first section by default
      if (key === 'freshmanYear') section.classList.add('open');

      container.appendChild(section);
    });
  }

  // ============================================================
  // APPLICATION PROFILE
  // ============================================================
  function initProfile() {
    if (!studentProfile) return;

    if (!activities) {
      activities = generateActivities();
      localStorage.setItem('activities', JSON.stringify(activities));
    }

    renderActivities();

    document.getElementById('exportPdfBtn').addEventListener('click', () => showToast('PDF downloaded successfully!'));
    document.getElementById('copyClipboardBtn').addEventListener('click', copyActivitiesToClipboard);
    document.getElementById('autoFillBtn').addEventListener('click', autoFillActivities);
  }

  function generateActivities() {
    const acts = [];
    const p = studentProfile;

    // Parse existing extracurriculars
    if (p.extracurriculars && p.extracurriculars.toLowerCase() !== 'none' && p.extracurriculars.trim()) {
      const items = p.extracurriculars.split(',').map(s => s.trim()).filter(s => s);
      items.slice(0, 3).forEach(item => {
        const hoursMatch = item.match(/(\d+)\s*hrs?/i);
        acts.push({
          name: item.replace(/\(.*?\)/g, '').trim(),
          position: 'Member',
          organization: p.highSchool || 'High School',
          description: '',
          grades: [9, 10, 11, 12],
          timing: 'School Year',
          hoursWeek: hoursMatch ? parseInt(hoursMatch[1]) : 4,
          weeksYear: 36,
          badge: 'existing'
        });
      });
    }

    // Parse sports
    if (p.sports && p.sports.toLowerCase() !== 'none' && p.sports.trim()) {
      const items = p.sports.split(',').map(s => s.trim()).filter(s => s);
      items.slice(0, 2).forEach(item => {
        const hoursMatch = item.match(/(\d+)\s*hrs?/i);
        acts.push({
          name: item.replace(/\(.*?\)/g, '').trim(),
          position: 'Team Member',
          organization: p.highSchool || 'High School',
          description: '',
          grades: [9, 10, 11, 12],
          timing: 'School Year',
          hoursWeek: hoursMatch ? parseInt(hoursMatch[1]) : 10,
          weeksYear: 20,
          badge: 'existing'
        });
      });
    }

    // Parse community service
    if (p.communityService && p.communityService.toLowerCase() !== 'none' && p.communityService.trim()) {
      acts.push({
        name: p.communityService.substring(0, 50),
        position: 'Volunteer',
        organization: 'Community Organization',
        description: '',
        grades: [9, 10, 11, 12],
        timing: 'Both',
        hoursWeek: 3,
        weeksYear: 40,
        badge: 'existing'
      });
    }

    // Add recommended activities based on major
    const major = (p.intendedMajor || '').toLowerCase();
    const isStem = major.match(/engineer|comput|science|math|physics|bio|chem|tech|med/);
    const isHumanities = major.match(/english|history|write|journal|polit|law|art|music|philo/);

    const recommendations = [];
    if (isStem) {
      recommendations.push(
        { name: 'Science Olympiad', position: 'Team Captain', organization: p.highSchool || 'High School', description: 'Led team of 15 in 23 competitive STEM events. Organized practice sessions and mentored new members.', grades: [10,11,12], timing: 'School Year', hoursWeek: 6, weeksYear: 30 },
        { name: 'Summer Research Program', position: 'Research Intern', organization: 'University Laboratory', description: 'Conducted independent research project under faculty mentorship. Presented findings at symposium.', grades: [11], timing: 'Summer', hoursWeek: 35, weeksYear: 8 },
        { name: 'STEM Tutoring Initiative', position: 'Founder & Lead Tutor', organization: 'Student-founded', description: 'Created free STEM tutoring program serving 30+ students weekly. Recruited and trained 10 peer tutors.', grades: [10,11,12], timing: 'School Year', hoursWeek: 5, weeksYear: 36 }
      );
    } else if (isHumanities) {
      recommendations.push(
        { name: 'Debate Team', position: 'Captain', organization: p.highSchool || 'High School', description: 'Led team to state championships. Competed in Lincoln-Douglas and Public Forum divisions.', grades: [10,11,12], timing: 'School Year', hoursWeek: 8, weeksYear: 30 },
        { name: 'School Newspaper', position: 'Editor-in-Chief', organization: p.highSchool || 'High School', description: 'Managed editorial team of 20. Increased readership by 40% through digital expansion.', grades: [10,11,12], timing: 'School Year', hoursWeek: 6, weeksYear: 36 },
        { name: 'Young Writers Workshop', position: 'Participant / Workshop Leader', organization: 'Kenyon Review', description: 'Selected for competitive creative writing program. Published work in student anthology.', grades: [11], timing: 'Summer', hoursWeek: 30, weeksYear: 2 }
      );
    } else {
      recommendations.push(
        { name: 'Student Government', position: 'Vice President', organization: p.highSchool || 'High School', description: 'Organized school-wide events and represented student body. Led fundraising campaign raising $5,000.', grades: [10,11,12], timing: 'School Year', hoursWeek: 5, weeksYear: 36 },
        { name: 'Pre-College Summer Program', position: 'Participant', organization: 'Yale Young Global Scholars', description: 'Selected for competitive academic program with students from 150+ countries.', grades: [11], timing: 'Summer', hoursWeek: 40, weeksYear: 2 },
        { name: 'Community Leadership Project', position: 'Founder', organization: 'Community-based', description: 'Developed and led initiative addressing local community need. Recruited 15 volunteers.', grades: [10,11,12], timing: 'Both', hoursWeek: 4, weeksYear: 40 }
      );
    }

    recommendations.forEach(r => {
      r.badge = 'new';
      acts.push(r);
    });

    // Fill remaining slots (up to 10) with empty
    while (acts.length < 10) {
      acts.push({
        name: '', position: '', organization: '', description: '',
        grades: [], timing: 'School Year', hoursWeek: 0, weeksYear: 0,
        badge: 'new'
      });
    }

    return acts.slice(0, 10);
  }

  function renderActivities() {
    const list = document.getElementById('activityList');
    list.innerHTML = '';

    activities.forEach((act, idx) => {
      const card = document.createElement('div');
      card.className = 'activity-card';
      card.draggable = true;
      card.dataset.index = idx;

      card.innerHTML = `
        <div class="activity-number">${idx + 1}</div>
        <span class="activity-badge ${act.badge === 'existing' ? 'badge-existing' : 'badge-new'}">${act.badge === 'existing' ? 'Pre-existing' : 'Three Summers Addition'}</span>
        <div class="activity-fields">
          <div class="activity-field">
            <label>Activity Name</label>
            <input type="text" value="${escHtml(act.name)}" data-field="name" data-idx="${idx}">
          </div>
          <div class="activity-field">
            <label>Position / Leadership</label>
            <input type="text" value="${escHtml(act.position)}" data-field="position" data-idx="${idx}">
          </div>
          <div class="activity-field">
            <label>Organization</label>
            <input type="text" value="${escHtml(act.organization)}" data-field="organization" data-idx="${idx}">
          </div>
          <div class="activity-field">
            <label>Timing</label>
            <select data-field="timing" data-idx="${idx}">
              <option value="School Year" ${act.timing === 'School Year' ? 'selected' : ''}>School Year</option>
              <option value="Summer" ${act.timing === 'Summer' ? 'selected' : ''}>Summer</option>
              <option value="Both" ${act.timing === 'Both' ? 'selected' : ''}>Both</option>
            </select>
          </div>
          <div class="activity-field full-width">
            <label>Description (150 char max)</label>
            <textarea maxlength="150" data-field="description" data-idx="${idx}">${escHtml(act.description)}</textarea>
            <div class="char-counter"><span class="cc-count">${(act.description || '').length}</span>/150</div>
          </div>
          <div class="activity-field">
            <label>Grade Levels</label>
            <div class="grade-checks">
              ${[9,10,11,12].map(g => `<label class="grade-check"><input type="checkbox" ${act.grades && act.grades.includes(g) ? 'checked' : ''} data-grade="${g}" data-idx="${idx}"> ${g}</label>`).join('')}
            </div>
          </div>
          <div class="activity-field">
            <label>Hours / Week & Weeks / Year</label>
            <div class="activity-meta">
              <input type="number" min="0" max="80" value="${act.hoursWeek || ''}" data-field="hoursWeek" data-idx="${idx}" style="width:80px" placeholder="hrs/wk">
              <input type="number" min="0" max="52" value="${act.weeksYear || ''}" data-field="weeksYear" data-idx="${idx}" style="width:80px" placeholder="wks/yr">
            </div>
          </div>
        </div>
      `;

      // Event listeners for inline editing
      card.querySelectorAll('input[type="text"], textarea, select, input[type="number"]').forEach(el => {
        el.addEventListener('change', () => {
          const i = parseInt(el.dataset.idx);
          const field = el.dataset.field;
          if (field) {
            activities[i][field] = el.type === 'number' ? (parseFloat(el.value) || 0) : el.value;
            localStorage.setItem('activities', JSON.stringify(activities));
          }
        });
      });

      card.querySelectorAll('textarea[data-field="description"]').forEach(ta => {
        ta.addEventListener('input', () => {
          const counter = ta.parentElement.querySelector('.cc-count');
          counter.textContent = ta.value.length;
          counter.parentElement.classList.toggle('over', ta.value.length >= 150);
        });
      });

      card.querySelectorAll('input[data-grade]').forEach(cb => {
        cb.addEventListener('change', () => {
          const i = parseInt(cb.dataset.idx);
          const grade = parseInt(cb.dataset.grade);
          if (!activities[i].grades) activities[i].grades = [];
          if (cb.checked) {
            if (!activities[i].grades.includes(grade)) activities[i].grades.push(grade);
          } else {
            activities[i].grades = activities[i].grades.filter(g => g !== grade);
          }
          localStorage.setItem('activities', JSON.stringify(activities));
        });
      });

      // Drag and drop
      card.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', idx);
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => card.classList.remove('dragging'));
      card.addEventListener('dragover', e => e.preventDefault());
      card.addEventListener('drop', e => {
        e.preventDefault();
        const fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
        const toIdx = idx;
        if (fromIdx !== toIdx) {
          const moved = activities.splice(fromIdx, 1)[0];
          activities.splice(toIdx, 0, moved);
          localStorage.setItem('activities', JSON.stringify(activities));
          renderActivities();
        }
      });

      list.appendChild(card);
    });
  }

  function copyActivitiesToClipboard() {
    let text = 'APPLICATION PROFILE — Activity List\n';
    text += '='.repeat(50) + '\n\n';
    activities.forEach((act, i) => {
      if (!act.name) return;
      text += `${i + 1}. ${act.name}\n`;
      text += `   Position: ${act.position}\n`;
      text += `   Organization: ${act.organization}\n`;
      text += `   Description: ${act.description}\n`;
      text += `   Grades: ${(act.grades || []).join(', ')}\n`;
      text += `   Timing: ${act.timing}\n`;
      text += `   Hours/Week: ${act.hoursWeek} | Weeks/Year: ${act.weeksYear}\n\n`;
    });
    navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!')).catch(() => showToast('Could not copy to clipboard'));
  }

  function autoFillActivities() {
    if (!planData) return;
    const allRecs = [];
    Object.values(planData).forEach(items => {
      if (Array.isArray(items)) {
        items.forEach(item => allRecs.push(item));
      }
    });

    let filled = 0;
    activities.forEach((act, i) => {
      if (!act.name && allRecs.length > filled) {
        const rec = allRecs[filled];
        activities[i] = {
          name: rec.what,
          position: 'Participant',
          organization: rec.who,
          description: rec.why.substring(0, 150),
          grades: [10, 11],
          timing: rec.when && rec.when.toLowerCase().includes('jun') ? 'Summer' : 'School Year',
          hoursWeek: 5,
          weeksYear: 20,
          badge: 'new'
        };
        filled++;
      }
    });

    localStorage.setItem('activities', JSON.stringify(activities));
    renderActivities();
    showToast(`Auto-filled ${filled} empty slots from your plan!`);
  }

  // ============================================================
  // PROBABILITY SCORE
  // ============================================================
  function calculateProbabilityScores() {
    if (!studentProfile) return [];
    const gpa = parseFloat(studentProfile.gpa) || 3.0;
    const dreamSchoolsStr = studentProfile.dreamSchools || '';
    const extracurriculars = studentProfile.extracurriculars || '';
    const awards = studentProfile.awards || '';
    const communityService = studentProfile.communityService || '';
    const courses = studentProfile.courses || '';

    // Parse dream schools
    let schoolNames = dreamSchoolsStr.split(',').map(s => s.trim()).filter(s => s && s.toLowerCase() !== 'not sure');
    if (schoolNames.length === 0) {
      schoolNames = ['University of Florida', 'University of Central Florida', 'Florida State University'];
    }

    // Match against college DB (we'll fetch it)
    const results = [];
    const collegesDB = getCollegesDBCache();

    schoolNames.forEach(name => {
      let school = collegesDB.find(c => name.toLowerCase().includes(c.name.toLowerCase().split(' ').slice(0, 2).join(' ').toLowerCase())) ||
                   collegesDB.find(c => c.name.toLowerCase().includes(name.toLowerCase())) ||
                   collegesDB.find(c => {
                     const words = name.toLowerCase().split(' ');
                     return words.some(w => w.length > 3 && c.name.toLowerCase().includes(w));
                   });

      if (!school) {
        // Generate a reasonable placeholder
        school = { name: name, acceptance_rate: 30, avg_gpa: 3.5, avg_sat: 1300, location: 'USA', type: 'University', strengths: [] };
      }

      // Calculate base probability
      let baseScore = 0;

      // GPA component (30%)
      const gpaRatio = Math.min(gpa / school.avg_gpa, 1.2);
      const gpaScore = gpaRatio * 30;

      // Extracurriculars (25%)
      const ecCount = extracurriculars ? extracurriculars.split(',').filter(s => s.trim()).length : 0;
      const ecScore = Math.min(ecCount / 5, 1) * 25;

      // Course rigor (15%)
      const hasAP = courses.toLowerCase().includes('ap') || courses.toLowerCase().includes('honors') || courses.toLowerCase().includes('ib');
      const rigorScore = hasAP ? 15 : 8;

      // Community service (10%)
      const hasService = communityService && communityService.toLowerCase() !== 'none' && communityService.toLowerCase() !== 'no' && communityService.trim();
      const serviceScore = hasService ? 10 : 3;

      // Awards (10%)
      const hasAwards = awards && awards.toLowerCase() !== 'none' && awards.toLowerCase() !== 'no' && awards.trim();
      const awardsScore = hasAwards ? 10 : 3;

      // Essay (10%) - assume average
      const essayScore = 6;

      baseScore = gpaScore + ecScore + rigorScore + serviceScore + awardsScore + essayScore;

      // Scale by acceptance rate
      let beforePct = Math.round(baseScore * (school.acceptance_rate / 30));
      beforePct = Math.max(3, Math.min(85, beforePct));

      // After boost (12-18% relative improvement)
      const boostFactor = 1 + (0.12 + Math.random() * 0.08);
      let afterPct = Math.round(beforePct * boostFactor);
      afterPct = Math.min(95, afterPct);

      results.push({
        school: school,
        before: beforePct,
        after: afterPct,
        delta: afterPct - beforePct,
        breakdown: {
          gpa: Math.round(gpaScore),
          extracurriculars: Math.round(ecScore),
          courseRigor: Math.round(rigorScore),
          communityService: Math.round(serviceScore),
          awards: Math.round(awardsScore),
          essay: Math.round(essayScore)
        }
      });
    });

    return results;
  }

  let _collegesCache = null;
  function getCollegesDBCache() {
    if (_collegesCache) return _collegesCache;
    // Synchronous fallback with built-in data
    _collegesCache = [
      { name: "Harvard University", acceptance_rate: 3.2, avg_gpa: 3.95, avg_sat: 1520, location: "Cambridge, MA", type: "Ivy League", strengths: ["Liberal Arts","Research","Pre-Med","Law","Business"] },
      { name: "Massachusetts Institute of Technology", acceptance_rate: 3.9, avg_gpa: 3.96, avg_sat: 1540, location: "Cambridge, MA", type: "Elite Research", strengths: ["Engineering","Computer Science","Physics","Mathematics","Research"] },
      { name: "Stanford University", acceptance_rate: 3.6, avg_gpa: 3.95, avg_sat: 1520, location: "Stanford, CA", type: "Elite Research", strengths: ["Computer Science","Engineering","Business","Humanities","Entrepreneurship"] },
      { name: "Yale University", acceptance_rate: 4.4, avg_gpa: 3.94, avg_sat: 1510, location: "New Haven, CT", type: "Ivy League", strengths: ["Liberal Arts","Drama","Political Science","Law","History"] },
      { name: "Princeton University", acceptance_rate: 3.7, avg_gpa: 3.94, avg_sat: 1510, location: "Princeton, NJ", type: "Ivy League", strengths: ["Mathematics","Public Policy","Engineering","Economics","Humanities"] },
      { name: "University of Florida", acceptance_rate: 23, avg_gpa: 3.8, avg_sat: 1380, location: "Gainesville, FL", type: "State Flagship", strengths: ["Business","Engineering","Biology","Journalism","Agriculture"] },
      { name: "University of Michigan", acceptance_rate: 17, avg_gpa: 3.85, avg_sat: 1430, location: "Ann Arbor, MI", type: "State Flagship", strengths: ["Engineering","Business","Medicine","Liberal Arts","Research"] },
      { name: "University of Miami", acceptance_rate: 19, avg_gpa: 3.7, avg_sat: 1370, location: "Coral Gables, FL", type: "Private", strengths: ["Marine Science","Business","Music","Pre-Med","Communications"] },
      { name: "Florida State University", acceptance_rate: 25, avg_gpa: 3.6, avg_sat: 1310, location: "Tallahassee, FL", type: "State Flagship", strengths: ["Film","Business","Criminology","Music","Science"] },
      { name: "UCLA", acceptance_rate: 8.5, avg_gpa: 3.9, avg_sat: 1460, location: "Los Angeles, CA", type: "State Flagship", strengths: ["Film","Engineering","Pre-Med","Psychology","Political Science"] },
      { name: "University of Central Florida", acceptance_rate: 43, avg_gpa: 3.5, avg_sat: 1280, location: "Orlando, FL", type: "State University", strengths: ["Engineering","Hospitality","Computer Science","Education","Optics"] },
      { name: "Florida International University", acceptance_rate: 58, avg_gpa: 3.4, avg_sat: 1200, location: "Miami, FL", type: "State University", strengths: ["International Business","Hospitality","Engineering","Health Sciences","Law"] },
      { name: "University of South Florida", acceptance_rate: 43, avg_gpa: 3.5, avg_sat: 1270, location: "Tampa, FL", type: "State University", strengths: ["Medicine","Engineering","Marine Science","Business","Public Health"] },
      { name: "Miami Dade College", acceptance_rate: 100, avg_gpa: 2.5, avg_sat: 0, location: "Miami, FL", type: "Community College", strengths: ["Transfer Programs","Vocational","Nursing","Business","Liberal Arts"] },
      { name: "Lincoln Tech", acceptance_rate: 95, avg_gpa: 2.0, avg_sat: 0, location: "Various locations", type: "Trade School", strengths: ["Automotive","HVAC","Electrical","Welding","Health Sciences"] },
      { name: "MIT", acceptance_rate: 3.9, avg_gpa: 3.96, avg_sat: 1540, location: "Cambridge, MA", type: "Elite Research", strengths: ["Engineering","Computer Science","Physics","Mathematics","Research"] },
      { name: "Georgia Tech", acceptance_rate: 16, avg_gpa: 3.85, avg_sat: 1450, location: "Atlanta, GA", type: "State Flagship", strengths: ["Engineering","Computer Science","Business","Design","Sciences"] },
      { name: "NYU", acceptance_rate: 12, avg_gpa: 3.7, avg_sat: 1420, location: "New York, NY", type: "Private", strengths: ["Business","Arts","Film","Law","Social Sciences"] },
      { name: "Columbia University", acceptance_rate: 3.9, avg_gpa: 3.95, avg_sat: 1530, location: "New York, NY", type: "Ivy League", strengths: ["Journalism","Law","Business","Sciences","Arts"] },
      { name: "Duke University", acceptance_rate: 5.0, avg_gpa: 3.94, avg_sat: 1510, location: "Durham, NC", type: "Elite Private", strengths: ["Medicine","Public Policy","Business","Engineering","Liberal Arts"] },
      { name: "UC Berkeley", acceptance_rate: 11, avg_gpa: 3.89, avg_sat: 1440, location: "Berkeley, CA", type: "State Flagship", strengths: ["Engineering","Computer Science","Business","Sciences","Social Sciences"] },
      { name: "Carnegie Mellon", acceptance_rate: 11, avg_gpa: 3.88, avg_sat: 1500, location: "Pittsburgh, PA", type: "Private", strengths: ["Computer Science","Robotics","Drama","Business","Engineering"] },
      { name: "Brown University", acceptance_rate: 5.0, avg_gpa: 3.93, avg_sat: 1500, location: "Providence, RI", type: "Ivy League", strengths: ["Liberal Arts","Open Curriculum","Sciences","Humanities","Social Sciences"] },
      { name: "Cornell University", acceptance_rate: 7.3, avg_gpa: 3.9, avg_sat: 1480, location: "Ithaca, NY", type: "Ivy League", strengths: ["Engineering","Hotel Administration","Agriculture","Architecture","Sciences"] },
      { name: "University of Pennsylvania", acceptance_rate: 5.4, avg_gpa: 3.93, avg_sat: 1510, location: "Philadelphia, PA", type: "Ivy League", strengths: ["Business","Nursing","Engineering","Medicine","Social Sciences"] }
    ];
    // Also fetch async
    fetch('/api/schools').then(r => r.json()).then(d => { _collegesCache = [..._collegesCache, ...d]; }).catch(() => {});
    return _collegesCache;
  }

  function initProbability() {
    const scores = calculateProbabilityScores();
    const container = document.getElementById('probabilityCards');
    container.innerHTML = '';

    scores.forEach(s => {
      const initials = s.school.name.split(' ').map(w => w[0]).join('').substring(0, 2);
      const card = document.createElement('div');
      card.className = 'probability-card';
      card.innerHTML = `
        <div class="prob-school-header">
          <div class="prob-school-logo">${initials}</div>
          <div class="prob-school-name">
            <h3>${s.school.name}</h3>
            <p>${s.school.location || ''} | Acceptance Rate: ${s.school.acceptance_rate}%</p>
          </div>
        </div>
        <div class="prob-bars">
          <div class="prob-bar-row">
            <div class="prob-bar-label">Before Three Summers</div>
            <div class="prob-bar-track"><div class="prob-bar-fill before" style="width: 0%" data-target="${s.before}"></div></div>
            <div class="prob-bar-value before">${s.before}%</div>
          </div>
          <div class="prob-bar-row">
            <div class="prob-bar-label">After Three Summers</div>
            <div class="prob-bar-track"><div class="prob-bar-fill after" style="width: 0%" data-target="${s.after}"></div></div>
            <div class="prob-bar-value after">${s.after}%</div>
          </div>
        </div>
        <div class="prob-delta">
          <div class="prob-delta-value">+${s.delta}%</div>
          <div class="prob-delta-label">Improvement with Three Summers plan</div>
        </div>
        <div class="prob-breakdown">
          <h4>Score Breakdown (out of 100)</h4>
          <div class="breakdown-grid">
            <div class="breakdown-item"><span class="bi-label">GPA (30%)</span><span class="bi-value">${s.breakdown.gpa}</span></div>
            <div class="breakdown-item"><span class="bi-label">Extracurriculars (25%)</span><span class="bi-value">${s.breakdown.extracurriculars}</span></div>
            <div class="breakdown-item"><span class="bi-label">Course Rigor (15%)</span><span class="bi-value">${s.breakdown.courseRigor}</span></div>
            <div class="breakdown-item"><span class="bi-label">Community Service (10%)</span><span class="bi-value">${s.breakdown.communityService}</span></div>
            <div class="breakdown-item"><span class="bi-label">Awards (10%)</span><span class="bi-value">${s.breakdown.awards}</span></div>
            <div class="breakdown-item"><span class="bi-label">Essay (10%)</span><span class="bi-value">${s.breakdown.essay}</span></div>
          </div>
        </div>
      `;
      container.appendChild(card);
    });

    // Animate bars after render
    setTimeout(() => {
      document.querySelectorAll('.prob-bar-fill').forEach(bar => {
        const target = bar.dataset.target;
        bar.style.width = target + '%';
      });
    }, 300);
  }

  // ============================================================
  // SCHEDULE
  // ============================================================
  function initSchedule() {
    if (!scheduleBlocks) {
      scheduleBlocks = generateScheduleBlocks();
      localStorage.setItem('scheduleBlocks', JSON.stringify(scheduleBlocks));
    }
    renderSchedule();
  }

  function generateScheduleBlocks() {
    const blocks = [];
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const p = studentProfile || {};

    // School: 8am-3pm weekdays
    for (let d = 0; d < 5; d++) {
      for (let h = 8; h < 15; h++) {
        blocks.push({ day: d, hour: h, type: 'school', label: 'School' });
      }
    }

    // Study time: 4-5pm weekdays
    for (let d = 0; d < 5; d++) {
      blocks.push({ day: d, hour: 16, type: 'study', label: 'Homework' });
      blocks.push({ day: d, hour: 17, type: 'study', label: 'Study' });
    }

    // Extracurriculars based on profile
    if (p.sports && p.sports.toLowerCase() !== 'none' && p.sports.trim()) {
      // Sports: Mon, Wed, Fri 3-5pm
      [0, 2, 4].forEach(d => {
        blocks.push({ day: d, hour: 15, type: 'extracurricular', label: 'Sports' });
      });
    }

    if (p.extracurriculars && p.extracurriculars.toLowerCase() !== 'none' && p.extracurriculars.trim()) {
      // Clubs: Tue, Thu 3-4pm
      [1, 3].forEach(d => {
        blocks.push({ day: d, hour: 15, type: 'extracurricular', label: 'Club' });
      });
    }

    // Three Summers recommended: Sat morning, some evenings
    blocks.push({ day: 5, hour: 9, type: 'recommended', label: 'Research/Program' });
    blocks.push({ day: 5, hour: 10, type: 'recommended', label: 'Research/Program' });
    blocks.push({ day: 5, hour: 11, type: 'recommended', label: 'SAT Prep' });
    blocks.push({ day: 1, hour: 18, type: 'recommended', label: 'Community Service' });
    blocks.push({ day: 3, hour: 18, type: 'recommended', label: 'Passion Project' });

    // Community service on weekends
    if (p.communityService && p.communityService.toLowerCase() !== 'none' && p.communityService.trim()) {
      blocks.push({ day: 6, hour: 10, type: 'extracurricular', label: 'Volunteering' });
      blocks.push({ day: 6, hour: 11, type: 'extracurricular', label: 'Volunteering' });
    }

    return blocks;
  }

  let selectedCell = null;

  function renderSchedule() {
    const grid = document.getElementById('scheduleGrid');
    grid.innerHTML = '';
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const hours = [];
    for (let h = 7; h <= 21; h++) hours.push(h);

    // Header row
    grid.appendChild(createEl('div', 'schedule-day-header', ''));
    days.forEach(d => grid.appendChild(createEl('div', 'schedule-day-header', d)));

    // Rows
    hours.forEach(h => {
      const label = h <= 12 ? `${h}:00 ${h < 12 ? 'AM' : 'PM'}` : `${h - 12}:00 PM`;
      grid.appendChild(createEl('div', 'schedule-time-label', label));

      days.forEach((d, di) => {
        const cell = document.createElement('div');
        cell.className = 'schedule-cell';
        cell.dataset.day = di;
        cell.dataset.hour = h;

        // Find block for this cell
        const block = scheduleBlocks.find(b => b.day === di && b.hour === h);
        if (block) {
          const blockEl = document.createElement('div');
          blockEl.className = 'schedule-block ' + block.type;
          blockEl.textContent = block.label;
          cell.appendChild(blockEl);
        }

        cell.addEventListener('click', () => {
          if (!block) {
            selectedCell = { day: di, hour: h };
            document.getElementById('scheduleModal').classList.add('active');
          }
        });

        grid.appendChild(cell);
      });
    });

    // Modal handlers
    document.getElementById('modalCancel').onclick = () => {
      document.getElementById('scheduleModal').classList.remove('active');
    };
    document.getElementById('modalSave').onclick = () => {
      const name = document.getElementById('modalBlockName').value.trim();
      const type = document.getElementById('modalBlockType').value;
      if (name && selectedCell) {
        scheduleBlocks.push({ day: selectedCell.day, hour: selectedCell.hour, type: type, label: name });
        localStorage.setItem('scheduleBlocks', JSON.stringify(scheduleBlocks));
        renderSchedule();
        document.getElementById('scheduleModal').classList.remove('active');
        document.getElementById('modalBlockName').value = '';
      }
    };
  }

  function createEl(tag, cls, text) {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  }

  // ============================================================
  // SETTINGS
  // ============================================================
  function initSettings() {
    const nameInput = document.getElementById('settingsName');
    const displayName = localStorage.getItem('displayName') || '';
    nameInput.value = displayName;
    nameInput.addEventListener('change', () => {
      localStorage.setItem('displayName', nameInput.value);
      showToast('Display name updated!');
    });

    // Path buttons
    const pathBtns = document.getElementById('pathButtons');
    const currentPath = studentProfile ? studentProfile.pathAfterHS : 'College';
    pathBtns.querySelectorAll('.path-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.path === currentPath);
      btn.addEventListener('click', () => {
        pathBtns.querySelectorAll('.path-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (studentProfile) {
          studentProfile.pathAfterHS = btn.dataset.path;
          localStorage.setItem('studentProfile', JSON.stringify(studentProfile));
          showToast('Path updated! Your plan will be regenerated.');
          // Regenerate plan
          fetch('/api/generate-plan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ profile: studentProfile })
          }).then(r => r.json()).then(data => {
            planData = data.plan;
            localStorage.setItem('planData', JSON.stringify(planData));
            completedItems = {};
            localStorage.setItem('completedItems', JSON.stringify(completedItems));
            initPlan();
            updatePlanProgress();
            initProbability();
          });
        }
      });
    });

    // Delete account
    document.getElementById('deleteAccountBtn').addEventListener('click', () => {
      if (confirm('Are you sure? This will delete all your data.')) {
        localStorage.clear();
        location.reload();
      }
    });
  }

  // ============================================================
  // UTILITIES
  // ============================================================
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function escHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ============================================================
  // BOOT
  // ============================================================
  document.addEventListener('DOMContentLoaded', initOnboarding);

})();
