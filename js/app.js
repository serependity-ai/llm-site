// ===== State =====
const STORAGE_KEY = 'llm_quiz_progress_v2';
let state = {
    currentView: 'home',
    currentTopic: null,
    currentIndex: 0,
    questions: [],
    answers: {},        // { questionId: { selected: [...], correct: bool } }
    isRandomMode: false,
    isWrongReview: false,
};

// ===== Topic Metadata =====
const TOPIC_META = {
    'Prompt Chaining':  { emoji: '🔗', gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
    'Routing & Prompting': { emoji: '🔀', gradient: 'linear-gradient(135deg, #f093fb, #f5576c)' },
    'Parallelization':  { emoji: '⚡', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    'Reflection':       { emoji: '🪞', gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
    'Tool Use':         { emoji: '🔧', gradient: 'linear-gradient(135deg, #fa709a, #fee140)' },
    'Planning':         { emoji: '📋', gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)' },
    'Memory Management':{ emoji: '🧠', gradient: 'linear-gradient(135deg, #fccb90, #d57eeb)' },
    'Reasoning':        { emoji: '💡', gradient: 'linear-gradient(135deg, #e0c3fc, #8ec5fc)' },
    'RAG':              { emoji: '🔍', gradient: 'linear-gradient(135deg, #f5576c, #ff9a9e)' },
    'MCP & Skills':     { emoji: '🔌', gradient: 'linear-gradient(135deg, #667eea, #4facfe)' },
    'Multi-Agent':      { emoji: '🤝', gradient: 'linear-gradient(135deg, #f093fb, #f5576c)' },
};

// ===== Progress Storage =====
function loadProgress() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch (e) {
        return {};
    }
}

function saveProgress() {
    try {
        const progress = loadProgress();
        // Save answers for current session
        for (const [qId, ans] of Object.entries(state.answers)) {
            progress[qId] = ans;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
        console.warn('Failed to save progress:', e);
    }
}

function getTopicProgress(topicKey) {
    const progress = loadProgress();
    const topic = QUIZ_DATA[topicKey];
    if (!topic) return { done: 0, correct: 0, total: 0 };

    const questions = topic.questions;
    let done = 0, correct = 0;
    for (const q of questions) {
        if (progress[q.id]) {
            done++;
            if (progress[q.id].correct) correct++;
        }
    }
    return { done, correct, total: questions.length };
}

function getOverallStats() {
    const progress = loadProgress();
    let total = 0, done = 0, correct = 0;
    for (const key of Object.keys(QUIZ_DATA)) {
        total += QUIZ_DATA[key].questions.length;
        for (const q of QUIZ_DATA[key].questions) {
            if (progress[q.id]) {
                done++;
                if (progress[q.id].correct) correct++;
            }
        }
    }
    return { total, done, correct };
}

function getWrongQuestions() {
    const progress = loadProgress();
    const wrong = [];
    for (const key of Object.keys(QUIZ_DATA)) {
        for (const q of QUIZ_DATA[key].questions) {
            if (progress[q.id] && !progress[q.id].correct) {
                wrong.push({ ...q, userAnswer: progress[q.id].selected });
            }
        }
    }
    // Shuffle
    for (let i = wrong.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [wrong[i], wrong[j]] = [wrong[j], wrong[i]];
    }
    return wrong;
}

// ===== View Management =====
function showView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`${viewName}-view`).classList.add('active');
    state.currentView = viewName;
    window.scrollTo(0, 0);
}

// ===== Home View =====
function renderHome() {
    const grid = document.getElementById('topic-grid');
    grid.innerHTML = '';

    const topicKeys = Object.keys(QUIZ_DATA);
    for (const key of topicKeys) {
        const topic = QUIZ_DATA[key];
        const meta = TOPIC_META[key] || { emoji: '📚', gradient: 'linear-gradient(135deg, #667eea, #764ba2)' };
        const prog = getTopicProgress(key);
        const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.onclick = () => startTopicQuiz(key);
        card.innerHTML = `
            <div>
                <div class="topic-emoji">${meta.emoji}</div>
                <div class="topic-name">${topic.name}</div>
                <div class="topic-count">${topic.questions.length} 题</div>
            </div>
            <div>
                ${prog.done > 0 ? `<div class="topic-badge">${prog.correct}/${prog.done} ✓</div>` : ''}
                <div class="topic-progress">
                    <div class="topic-progress-fill" style="width: ${pct}%"></div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    }

    // Update stats
    const stats = getOverallStats();
    document.getElementById('total-questions').textContent = stats.total;
    document.getElementById('completed-count').textContent = stats.done;
    document.getElementById('accuracy-rate').textContent = stats.done > 0
        ? Math.round((stats.correct / stats.done) * 100) + '%'
        : '-';
}

// ===== Start Quiz =====
function startTopicQuiz(topicKey) {
    state.currentTopic = topicKey;
    state.questions = [...QUIZ_DATA[topicKey].questions];
    state.currentIndex = 0;
    state.answers = {};
    state.isRandomMode = false;
    state.isWrongReview = false;

    // Load existing progress into answers
    const progress = loadProgress();
    for (const q of state.questions) {
        if (progress[q.id]) {
            state.answers[q.id] = progress[q.id];
        }
    }

    document.getElementById('quiz-title').textContent = QUIZ_DATA[topicKey].name;
    showView('quiz');
    renderQuestion();
}

function startRandomQuiz() {
    state.currentTopic = null;
    state.isRandomMode = true;
    state.isWrongReview = false;

    // Collect all questions and shuffle
    let allQuestions = [];
    for (const key of Object.keys(QUIZ_DATA)) {
        allQuestions.push(...QUIZ_DATA[key].questions);
    }
    // Shuffle
    for (let i = allQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }

    state.questions = allQuestions;
    state.currentIndex = 0;
    state.answers = {};

    const progress = loadProgress();
    for (const q of state.questions) {
        if (progress[q.id]) {
            state.answers[q.id] = progress[q.id];
        }
    }

    document.getElementById('quiz-title').textContent = '🎲 随机刷题';
    showView('quiz');
    renderQuestion();
}

function startWrongReview() {
    const wrong = getWrongQuestions();
    if (wrong.length === 0) {
        showToast('暂无错题，继续加油！ 🎉');
        return;
    }

    state.currentTopic = null;
    state.isRandomMode = false;
    state.isWrongReview = true;
    state.questions = wrong;
    state.currentIndex = 0;
    state.answers = {};

    // Reset answers for wrong questions so user can re-answer
    // (but keep progress for display)

    document.getElementById('quiz-title').textContent = '📝 错题回顾';
    showView('quiz');
    renderQuestion();
}

// ===== Question Rendering =====
function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    const total = state.questions.length;
    const current = state.currentIndex + 1;

    // Update progress
    document.getElementById('quiz-progress-text').textContent = `${current}/${total}`;
    document.getElementById('progress-bar').style.width = `${(current / total) * 100}%`;

    // Update nav buttons
    document.getElementById('btn-prev').disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === total - 1;
    const btnNext = document.getElementById('btn-next');
    if (isLast) {
        btnNext.textContent = '📊 查看结果';
        btnNext.className = 'btn btn-nav btn-submit';
    } else {
        btnNext.textContent = '下一题 →';
        btnNext.className = 'btn btn-nav';
    }

    // Check if already answered
    const existing = state.answers[q.id];
    const isAnswered = !!existing;

    // Build question card
    const card = document.getElementById('question-card');
    const typeBadge = q.type === 'single' ? '<span class="question-type-badge badge-single">单选题</span>'
        : q.type === 'multiple' ? '<span class="question-type-badge badge-multiple">多选题</span>'
        : '<span class="question-type-badge badge-judge">判断题</span>';

    // Format question text (handle code blocks)
    const formattedQ = formatQuestionText(q.question);

    let optionsHtml = '';
    const isMulti = q.type === 'multiple';

    for (const opt of q.options) {
        let classes = 'option-item';
        if (isAnswered) {
            classes += ' disabled';
            const selected = existing.selected.includes(opt.label);
            const isCorrectOpt = q.answer.includes(opt.label);
            if (selected && isCorrectOpt) classes += ' correct';
            else if (selected && !isCorrectOpt) classes += ' wrong';
            else if (isCorrectOpt) classes += ' show-correct';
        }

        const markerClass = isMulti ? 'option-marker checkbox' : 'option-marker';
        const escapedOptText = opt.text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        optionsHtml += `
            <div class="${classes}" data-label="${opt.label}"
                 onclick="${isAnswered ? '' : (isMulti ? `toggleMultiOption('${opt.label}')` : `selectOption('${opt.label}')`)}">
                <div class="${markerClass}">${opt.label}</div>
                <div class="option-text">${escapedOptText}</div>
            </div>
        `;
    }

    // For multiple choice, add confirm button
    let confirmHtml = '';
    if (isMulti && !isAnswered) {
        confirmHtml = `<button class="btn-confirm-multi" id="btn-confirm" onclick="confirmMultiAnswer()" disabled>确认答案</button>`;
    }

    // Explanation (only show if answered)
    let explanationHtml = '';
    if (isAnswered) {
        const isCorrect = existing.correct;
        const escapedExplanation = (q.explanation || '暂无解析')
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        explanationHtml = `
            <div class="explanation-box">
                <div class="explanation-title">${isCorrect ? '✅ 回答正确！' : '❌ 回答错误'}</div>
                <div class="explanation-text">${escapedExplanation}</div>
            </div>
        `;
    }

    card.innerHTML = `
        ${typeBadge}
        <div class="question-text">${formattedQ}</div>
        <div class="options-list" id="options-list">
            ${optionsHtml}
        </div>
        ${confirmHtml}
        ${explanationHtml}
    `;

    // Reset multi-select state
    _multiSelected = [];
}

function formatQuestionText(text) {
    if (!text) return '';
    // Escape HTML
    let html = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    // Handle code blocks (```)
    html = html.replace(/```(\w*)\n?([\s\S]*?)```/g, (match, lang, code) => {
        return `<pre><code>${code.trim()}</code></pre>`;
    });

    // Handle inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Handle newlines
    html = html.replace(/\n/g, '<br>');

    return html;
}

// ===== Answer Selection =====
function selectOption(label) {
    const q = state.questions[state.currentIndex];
    if (!q || state.answers[q.id]) return;

    const isCorrect = q.answer === label;

    state.answers[q.id] = {
        selected: [label],
        correct: isCorrect,
    };

    saveProgress();
    renderQuestion();
}

// Multi-choice handling
let _multiSelected = [];

function toggleMultiOption(label) {
    const q = state.questions[state.currentIndex];
    if (!q || state.answers[q.id]) return;

    const idx = _multiSelected.indexOf(label);
    if (idx >= 0) {
        _multiSelected.splice(idx, 1);
    } else {
        _multiSelected.push(label);
    }

    // Update UI
    document.querySelectorAll('#options-list .option-item').forEach(el => {
        if (_multiSelected.includes(el.dataset.label)) {
            el.classList.add('selected');
        } else {
            el.classList.remove('selected');
        }
    });

    // Enable/disable confirm button
    const btn = document.getElementById('btn-confirm');
    if (btn) {
        btn.disabled = _multiSelected.length === 0;
    }
}

function confirmMultiAnswer() {
    const q = state.questions[state.currentIndex];
    if (!q || state.answers[q.id]) return;

    const selected = [..._multiSelected].sort().join('');
    const correct = q.answer.split('').sort().join('');
    const isCorrect = selected === correct;

    state.answers[q.id] = {
        selected: [..._multiSelected],
        correct: isCorrect,
    };

    _multiSelected = [];
    saveProgress();
    renderQuestion();
}

// ===== Navigation =====
function prevQuestion() {
    if (state.currentIndex > 0) {
        state.currentIndex--;
        _multiSelected = [];
        renderQuestion();
    }
}

function nextQuestion() {
    if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex++;
        _multiSelected = [];
        renderQuestion();
    } else {
        // Show results
        showResults();
    }
}

function goHome() {
    renderHome();
    showView('home');
}

// ===== Results =====
function showResults() {
    let correct = 0, wrong = 0, unanswered = 0;
    const wrongQuestions = [];

    for (const q of state.questions) {
        const ans = state.answers[q.id];
        if (!ans) {
            unanswered++;
        } else if (ans.correct) {
            correct++;
        } else {
            wrong++;
            wrongQuestions.push({ ...q, userAnswer: ans.selected });
        }
    }

    const total = state.questions.length;
    const answered = correct + wrong;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;

    const resultCard = document.getElementById('result-card');
    resultCard.style.textAlign = 'center';
    resultCard.innerHTML = `
        <div class="result-score">${score}</div>
        <div class="result-score-label">总分 (满分100)</div>
        <div class="result-stats">
            <div class="result-stat">
                <div class="result-stat-num green">${correct}</div>
                <div class="result-stat-label">正确</div>
            </div>
            <div class="result-stat">
                <div class="result-stat-num red">${wrong}</div>
                <div class="result-stat-label">错误</div>
            </div>
            <div class="result-stat">
                <div class="result-stat-num blue">${unanswered}</div>
                <div class="result-stat-label">未答</div>
            </div>
        </div>
    `;

    // Store wrong questions for review
    state._wrongQuestions = wrongQuestions;

    // Update buttons
    document.getElementById('btn-review-wrong').style.display = wrong > 0 ? '' : 'none';

    showView('result');
}

function retryQuiz() {
    // Clear answers for current questions
    for (const q of state.questions) {
        delete state.answers[q.id];
    }

    // Also clear from localStorage
    const progress = loadProgress();
    for (const q of state.questions) {
        delete progress[q.id];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));

    state.currentIndex = 0;
    _multiSelected = [];
    showView('quiz');
    renderQuestion();
}

function reviewWrongAnswers() {
    if (!state._wrongQuestions || state._wrongQuestions.length === 0) {
        showToast('没有错题！ 🎉');
        return;
    }

    // Show wrong questions as a list
    const resultCard = document.getElementById('result-card');

    let html = '<div class="wrong-list">';
    for (const q of state._wrongQuestions) {
        const userAnsText = q.userAnswer.map(l => {
            const opt = q.options.find(o => o.label === l);
            return opt ? `${l}. ${opt.text}` : l;
        }).join(', ');

        const correctOpt = q.options.filter(o => q.answer.includes(o.label));
        const correctAnsText = correctOpt.map(o => `${o.label}. ${o.text}`).join(', ');

        html += `
            <div class="wrong-item">
                <div class="wrong-item-q">${q.num}. ${formatQuestionText(q.question)}</div>
                <div class="wrong-item-info">
                    <span class="your-answer">❌ 你的答案: ${userAnsText}</span>
                    <span class="correct-answer">✅ 正确答案: ${correctAnsText}</span>
                    ${q.explanation ? `<span style="margin-top:6px;display:block;color:#4a5568;">💡 ${q.explanation}</span>` : ''}
                </div>
            </div>
        `;
    }
    html += '</div>';

    resultCard.innerHTML = html;
    resultCard.style.textAlign = 'left';
}

function resetProgress() {
    if (confirm('确定要重置所有做题进度吗？此操作不可恢复。')) {
        localStorage.removeItem(STORAGE_KEY);
        state.answers = {};
        renderHome();
        showToast('进度已重置 ✅');
    }
}

// ===== Toast =====
function showToast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    renderHome();
});
