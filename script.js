// Data for quiz questions

const quizData = [

    {

        question: "What is the capital of France?",

        options: ["Berlin", "Madrid", "Paris", "Lisbon"],

        answer: "Paris"

    },

    {

        question: "Which language is primarily used for web development?",

        options: ["Python", "HTML", "Java", "C++"],

        answer: "HTML"

    },

    {

        question: "Who wrote 'Hamlet'?",

        options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],

        answer: "William Shakespeare"

    },

    {

        question: "What is the largest planet in our solar system?",

        options: ["Earth", "Mars", "Jupiter", "Saturn"],

        answer: "Jupiter"

    },

    {

        question: "Which country is known as the Land of the Rising Sun?",

        options: ["China", "Japan", "South Korea", "India"],

        answer: "Japan"

    },

    {

        question: "What does CSS stand for?",

        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],

        answer: "Cascading Style Sheets"

    },

    {

        question: "Which HTML tag is used to define an unordered list?",

        options: ["<list>", "<ul>", "<ol>", "<li>"],

        answer: "<ul>"

    },

    {

        question: "Which JavaScript method converts JSON to a JavaScript object?",

        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],

        answer: "JSON.parse()"

    },

    {

        question: "Which symbol is used for comments in JavaScript?",

        options: ["//", "/* */", "#", "<!-- -->"],

        answer: "//"

    },

    {

        question: "What does HTML stand for?",

        options: ["HyperText Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"],

        answer: "HyperText Markup Language"

    }

];

// Quiz functionality

const quizWrapper = document.getElementById('quiz-slide-wrapper');

const prevBtn = document.getElementById('prev-btn');

const nextBtn = document.getElementById('next-btn');

const submitBtn = document.getElementById('submit-btn');

const quizScoreEl = document.getElementById('quiz-score');

const quizRewardEl = document.getElementById('quiz-reward');

const scoreChartEl = document.getElementById('score-chart');

let currentSlide = 0;

let userAnswers = new Array(quizData.length).fill(null);

function createQuizSlides() {

    quizData.forEach((q, index) => {

        const slide = document.createElement('div');

        slide.classList.add('quiz-slide');

        if (index === 0) slide.classList.add('active');

        const questionEl = document.createElement('div');

        questionEl.className = 'question-text';

        questionEl.textContent = `Q${index + 1}: ${q.question}`;

        slide.appendChild(questionEl);

        const optionsContainer = document.createElement('div');

        optionsContainer.className = 'options';

        q.options.forEach(option => {

            const btn = document.createElement('button');

            btn.textContent = option;

            btn.onclick = () => {

                userAnswers[index] = option;

                highlightSelected(index, option);

            };

            optionsContainer.appendChild(btn);

        });

        slide.appendChild(optionsContainer);

        quizWrapper.appendChild(slide);

    });

}

function highlightSelected(slideIndex, selectedOption) {

    const slide = quizWrapper.children[slideIndex];

    const buttons = slide.querySelectorAll('button');

    buttons.forEach(button => {

        button.style.backgroundColor = '';

        button.style.color = '';

        if (button.textContent === selectedOption) {

            button.style.backgroundColor = 'var(--auro-pink)';

            button.style.color = 'white';

        }

    });

}

function showSlide(n) {

    const slides = quizWrapper.children;

    slides[currentSlide].classList.remove('active');

    slides[n].classList.add('active');

    currentSlide = n;

    prevBtn.disabled = (currentSlide === 0);

    if (currentSlide === slides.length - 1) {

        nextBtn.style.display = 'none';

        submitBtn.style.display = 'inline-block';

    } else {

        nextBtn.style.display = 'inline-block';

        submitBtn.style.display = 'none';

    }

}

prevBtn.onclick = () => {

    if (currentSlide > 0) showSlide(currentSlide - 1);

};

nextBtn.onclick = () => {

    if (currentSlide < quizData.length - 1) showSlide(currentSlide + 1);

};

submitBtn.onclick = () => {

    if (userAnswers.includes(null)) {

        alert('Please answer all questions before submitting!');

        return;

    }

    calculateScore();

};

function calculateScore() {

    let score = 0;

    for (let i = 0; i < quizData.length; i++) {

        if (userAnswers[i] === quizData[i].answer) score++;

    }

    quizScoreEl.style.display = 'block';

    quizScoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;

    // Show reward message

    let rewardMessage = '';

    if (score === quizData.length) {

        rewardMessage = "Excellent! You're a Quiz Master! 🎉";

    } else if (score >= quizData.length * 0.7) {

        rewardMessage = "Great Job! Keep it up! 🌟";

    } else if (score >= quizData.length * 0.4) {

        rewardMessage = "Good effort! Try again to improve! 👍";

    } else {

        rewardMessage = "Keep practicing! You got this! 💪";

    }

    quizRewardEl.style.display = 'block';

    quizRewardEl.textContent = rewardMessage;

    // Show score chart

    showScoreChart(score);

    // Disable buttons after submission

    prevBtn.disabled = true;

    nextBtn.disabled = true;

    submitBtn.disabled = true;

}

function showScoreChart(score) {

    scoreChartEl.style.display = 'block';

    const ctx = scoreChartEl.getContext('2d');

    if (window.scoreChart) {

        window.scoreChart.destroy();

    }

    window.scoreChart = new Chart(ctx, {

        type: 'doughnut',

        data: {

            labels: ['Correct', 'Incorrect'],

            datasets: [{

                label: 'Quiz Score',

                data: [score, quizData.length - score],

                backgroundColor: ['#E881A6', '#F7C8D0'],

                borderWidth: 0

            }]

        },

        options: {

            responsive: true,

            cutout: '70%',

            plugins: {

                legend: {

                    position: 'bottom',

                    labels: {

                        color: '#B45972',

                        font: {

                            weight: 'bold'

                        }

                    }

                },

                tooltip: {

                    enabled: true

                }

            }

        }

    });

}

// Initial setup

createQuizSlides();

showSlide(0);

// Unique Graph Section with Chart.js - Example

const graphCtx = document.getElementById('uniqueGraph').getContext('2d');

const gradient = graphCtx.createLinearGradient(0, 0, 0, 400);

gradient.addColorStop(0, '#E881A6');

gradient.addColorStop(1, '#F7C8D0');

const uniqueChart = new Chart(graphCtx, {

    type: 'line',

    data: {

        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],

        datasets: [{

            label: 'Aurora Pink Data',

            data: [12, 19, 14, 21, 18, 25, 22],

            backgroundColor: gradient,

            borderColor: '#B45972',

            borderWidth: 3,

            fill: true,

            tension: 0.3,

            pointRadius: 6,

            pointBackgroundColor: '#E881A6',

            pointHoverRadius: 8

        }]

    },

    options: {

        responsive: true,

        scales: {

            y: {

                beginAtZero: true,

                grid: {

                    color: '#f8e2e8'

                },

                ticks: {

                    color: '#B45972',

                    font: { weight: '600' }

                }

            },

            x: {

                grid: {

                    color: '#f8e2e8'

                },

                ticks: {

                    color: '#B45972',

                    font: { weight: '600' }

                }

            }

        },

        plugins: {

            legend: { labels: { color: '#B45972', font: { weight: '700' } } }

        }

    }

});

// Contact form submission handler (example)

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {

    e.preventDefault();

    alert('Thank you for contacting me! I will get back to you soon.');

    contactForm.reset();

});

