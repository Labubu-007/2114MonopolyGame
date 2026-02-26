document.addEventListener('DOMContentLoaded', () => {
    // State Management
    let quizData = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;

    const API_URL = 'https://xz5414-n8n-free.hf.space/webhook-test/efa7d4ab-2b1a-4793-8637-0169eea661df';

    // DOM Elements
    const setupScreen = document.getElementById('setup-screen');
    const loadingScreen = document.getElementById('loading-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');

    const setupForm = document.getElementById('quiz-setup-form');
    const questionContainer = document.getElementById('question-container');
    const progressBar = document.getElementById('progress-bar');
    const questionCounter = document.getElementById('question-counter');
    const currentScoreDisplay = document.getElementById('current-score');
    const nextBtn = document.getElementById('next-btn');

    const finalScore = document.getElementById('final-score');
    const resultMessage = document.getElementById('result-message');
    const restartBtn = document.getElementById('restart-btn');

    // Transitions
    function showScreen(screenId) {
        [setupScreen, loadingScreen, quizScreen, resultsScreen].forEach(screen => {
            screen.classList.remove('active');
            setTimeout(() => {
                if (!screen.classList.contains('active')) screen.style.display = 'none';
            }, 300);
        });

        const target = document.getElementById(screenId);
        target.style.display = 'block';
        setTimeout(() => {
            target.classList.add('active');
        }, 50);
    }

    // API Call
    async function fetchQuiz(topic, number, difficulty) {
        showScreen('loading-screen');

        try {
            const params = new URLSearchParams({ topic, number, difficulty });
            const response = await fetch(`${API_URL}?${params.toString()}`);

            if (!response.ok) {
                console.warn(`Webhook returned ${response.status}. Falling back to mock questions.`);
                // Fallback to mock data if webhook fails
                quizData = getMockQuestions(topic, number);
            } else {
                const data = await response.json();
                quizData = Array.isArray(data) ? data : [data];
            }

            if (!quizData || quizData.length === 0) throw new Error('No questions received');

            setTimeout(() => startQuiz(), 1500); // Small delay for UX
        } catch (error) {
            console.error('Error:', error);
            // Even on network error, try to show mock data so the app is usable
            quizData = getMockQuestions(topic, number);
            if (quizData.length > 0) {
                setTimeout(() => startQuiz(), 1500);
            } else {
                alert('Oops! Failed to load questions and mock data failed too.');
                showScreen('setup-screen');
            }
        }
    }

    function getMockQuestions(topic, number) {
        const count = parseInt(number) || 3;
        const mocks = [];
        for (let i = 1; i <= count; i++) {
            mocks.push({
                id: `mock_${i}`,
                type: 'multiple_choice',
                question: `[MOCK] Sample question about ${topic} #${i}?`,
                options: [
                    { id: 'A', text: `Option A for ${topic}` },
                    { id: 'B', text: `Option B for ${topic}` },
                    { id: 'C', text: `Correct Answer for ${topic}` },
                    { id: 'D', text: `Option D for ${topic}` }
                ],
                correct_answer: 'C'
            });
        }
        return mocks;
    }

    // Quiz Lifecycle
    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        showScreen('quiz-screen');
        renderQuestion();
    }

    function renderQuestion() {
        const question = quizData[currentQuestionIndex];
        selectedOption = null;
        nextBtn.classList.add('hidden');

        // Update stats
        questionCounter.textContent = `Question ${currentQuestionIndex + 1}/${quizData.length}`;
        currentScoreDisplay.textContent = `Score: ${score}`;
        progressBar.style.width = `${((currentQuestionIndex) / quizData.length) * 100}%`;

        // Render HTML
        questionContainer.innerHTML = `
            <h2>${question.question}</h2>
            <div class="options-grid">
                ${question.options.map(option => `
                    <button class="option-btn" data-id="${option.id}">
                        <span class="option-id">${option.id}</span>
                        <span class="option-text">${option.text}</span>
                    </button>
                `).join('')}
            </div>
        `;

        // Add Listeners
        const optionBtns = questionContainer.querySelectorAll('.option-btn');
        optionBtns.forEach(btn => {
            btn.addEventListener('click', () => handleAnswer(btn, question.correct_answer));
        });
    }

    function handleAnswer(button, correctAnswer) {
        if (selectedOption) return; // Prevent multiple clicks

        selectedOption = button.dataset.id;
        const optionBtns = questionContainer.querySelectorAll('.option-btn');

        if (selectedOption === correctAnswer) {
            button.classList.add('correct');
            score++;
            currentScoreDisplay.textContent = `Score: ${score}`;
        } else {
            button.classList.add('incorrect');
            // Show the correct one
            optionBtns.forEach(btn => {
                if (btn.dataset.id === correctAnswer) btn.classList.add('correct');
            });
        }

        // Disable all buttons
        optionBtns.forEach(btn => btn.disabled = true);

        // Show next button
        nextBtn.classList.remove('hidden');
        if (currentQuestionIndex === quizData.length - 1) {
            nextBtn.textContent = 'See Results';
        } else {
            nextBtn.textContent = 'Next Question';
        }
    }

    function showResults() {
        showScreen('results-screen');
        finalScore.textContent = `${score}/${quizData.length}`;

        const percentage = (score / quizData.length) * 100;
        if (percentage === 100) resultMessage.textContent = "Perfect! You're a true master.";
        else if (percentage >= 70) resultMessage.textContent = "Great job! You know your stuff.";
        else if (percentage >= 40) resultMessage.textContent = "Not bad! Keep practicing.";
        else resultMessage.textContent = "Keep learning! You'll get better next time.";

        // Special icon based on score
        const badge = document.getElementById('result-badge');
        badge.innerHTML = percentage >= 70 ? '🏆' : (percentage >= 40 ? '⭐' : '📚');
    }

    // Event Listeners
    setupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(setupForm);
        fetchQuiz(
            formData.get('topic'),
            formData.get('number'),
            formData.get('difficulty')
        );
    });

    nextBtn.addEventListener('click', () => {
        if (currentQuestionIndex < quizData.length - 1) {
            currentQuestionIndex++;
            renderQuestion();
        } else {
            showResults();
        }
    });

    restartBtn.addEventListener('click', () => {
        showScreen('setup-screen');
        setupForm.reset();
    });
});
