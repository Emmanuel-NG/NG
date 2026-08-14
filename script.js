// Quiz Data
const quizzes = {
    science: {
        category: 'Sciences',
        questions: [
            {
                question: 'Quel est le plus grand planète du système solaire?',
                answers: ['Mars', 'Jupiter', 'Saturne', 'Neptune'],
                correct: 1
            },
            {
                question: 'Combien de continents y a-t-il sur Terre?',
                answers: ['5', '6', '7', '8'],
                correct: 2
            },
            {
                question: 'Quel élément a pour symbole chimique O?',
                answers: ['Or', 'Oxygène', 'Osmium', 'Oganesson'],
                correct: 1
            },
            {
                question: 'Quelle est la vitesse de la lumière?',
                answers: ['300 000 km/s', '150 000 km/s', '450 000 km/s', '600 000 km/s'],
                correct: 0
            },
            {
                question: 'Quel gaz est le plus abondant dans l\'atmosphère?',
                answers: ['Oxygène', 'Dioxyde de carbone', 'Azote', 'Argon'],
                correct: 2
            },
            {
                question: 'Quel scientifique a découvert la pénicilline?',
                answers: ['Marie Curie', 'Alexander Fleming', 'Louis Pasteur', 'Rosalind Franklin'],
                correct: 1
            },
            {
                question: 'Combien de chromosomes a un humain?',
                answers: ['23', '46', '48', '52'],
                correct: 1
            },
            {
                question: 'Quel est le plus grand océan du monde?',
                answers: ['Atlantique', 'Arctique', 'Pacifique', 'Indien'],
                correct: 2
            },
            {
                question: 'En quelle année l\'homme a marché sur la lune pour la première fois?',
                answers: ['1965', '1967', '1969', '1971'],
                correct: 2
            },
            {
                question: 'Quel est le plus haut sommet du monde?',
                answers: ['Mont Blanc', 'Mont Everest', 'Kilimandjaro', 'Denali'],
                correct: 1
            }
        ]
    },
    histoire: {
        category: 'Histoire',
        questions: [
            {
                question: 'En quelle année la Révolution française a-t-elle commencé?',
                answers: ['1789', '1799', '1879', '1889'],
                correct: 0
            },
            {
                question: 'Qui était le premier président des États-Unis?',
                answers: ['Thomas Jefferson', 'George Washington', 'Benjamin Franklin', 'Alexander Hamilton'],
                correct: 1
            },
            {
                question: 'En quelle année la Seconde Guerre mondiale a-t-elle pris fin?',
                answers: ['1943', '1944', '1945', '1946'],
                correct: 2
            },
            {
                question: 'Quel empire a été fondé par Alexandre le Grand?',
                answers: ['Romain', 'Macédonien', 'Perse', 'Égyptien'],
                correct: 1
            },
            {
                question: 'Qui a peint la Chapelle Sixtine?',
                answers: ['Léonard de Vinci', 'Michelangelo', 'Raphaël', 'Botticelli'],
                correct: 1
            },
            {
                question: 'En quelle année Christophe Colomb a-t-il découvert l\'Amérique?',
                answers: ['1490', '1491', '1492', '1493'],
                correct: 2
            },
            {
                question: 'Quel roi français est connu pour avoir construit Versailles?',
                answers: ['Louis XIII', 'Louis XIV', 'Louis XV', 'Louis XVI'],
                correct: 1
            },
            {
                question: 'En quelle année la Bastille a-t-elle été prise?',
                answers: ['1787', '1788', '1789', '1790'],
                correct: 2
            },
            {
                question: 'Quel était le nom du mur qui divisait Berlin?',
                answers: ['Mur de la Honte', 'Mur de Berlin', 'Rideau de Fer', 'Mur de la Paix'],
                correct: 1
            },
            {
                question: 'En quelle année l\'Égypte antique a-t-elle commencé?',
                answers: ['3000 av. J.-C.', '2000 av. J.-C.', '1000 av. J.-C.', '500 av. J.-C.'],
                correct: 0
            }
        ]
    },
    geographie: {
        category: 'Géographie',
        questions: [
            {
                question: 'Quelle est la capitale de la France?',
                answers: ['Lyon', 'Marseille', 'Paris', 'Toulouse'],
                correct: 2
            },
            {
                question: 'Quel est le plus long fleuve du monde?',
                answers: ['Amazone', 'Nil', 'Yangtzé', 'Mississippi'],
                correct: 1
            },
            {
                question: 'Quelle est la capitale du Japon?',
                answers: ['Osaka', 'Tokyo', 'Kyoto', 'Nagasaki'],
                correct: 1
            },
            {
                question: 'Quel désert est le plus grand du monde?',
                answers: ['Sahara', 'Arabie', 'Kalahari', 'Gobi'],
                correct: 0
            },
            {
                question: 'En quelle continent se trouve la Nouvelle-Zélande?',
                answers: ['Asie', 'Océanie', 'Australie', 'Pacifique'],
                correct: 1
            },
            {
                question: 'Quel est le plus haut sommet d\'Afrique?',
                answers: ['Mont Kenya', 'Kilimandjaro', 'Mont Cameroun', 'Pic Speke'],
                correct: 1
            },
            {
                question: 'Combien de pays y a-t-il en Afrique?',
                answers: ['48', '52', '54', '56'],
                correct: 2
            },
            {
                question: 'Quel est le pays le plus peuplé du monde?',
                answers: ['Inde', 'Chine', 'États-Unis', 'Indonésie'],
                correct: 1
            },
            {
                question: 'Quelle est la capitale de l\'Australie?',
                answers: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
                correct: 2
            },
            {
                question: 'Quel océan est le plus profond?',
                answers: ['Atlantique', 'Indien', 'Arctique', 'Pacifique'],
                correct: 3
            }
        ]
    },
    mathematiques: {
        category: 'Mathématiques',
        questions: [
            {
                question: 'Quel est le résultat de 12 + 8?',
                answers: ['18', '19', '20', '21'],
                correct: 2
            },
            {
                question: 'Quel est le résultat de 15 × 3?',
                answers: ['40', '45', '50', '55'],
                correct: 1
            },
            {
                question: 'Quel est le résultat de 100 ÷ 4?',
                answers: ['20', '25', '30', '35'],
                correct: 1
            },
            {
                question: 'Quel est le carré de 7?',
                answers: ['42', '49', '56', '63'],
                correct: 1
            },
            {
                question: 'Quel est la racine carrée de 144?',
                answers: ['10', '11', '12', '13'],
                correct: 2
            },
            {
                question: 'Quel est le pourcentage de 25% de 200?',
                answers: ['25', '50', '75', '100'],
                correct: 1
            },
            {
                question: 'Quel est le résultat de 2³?',
                answers: ['6', '8', '10', '12'],
                correct: 1
            },
            {
                question: 'Quel est le PPCM (Plus Petit Commun Multiple) de 4 et 6?',
                answers: ['12', '24', '8', '10'],
                correct: 0
            },
            {
                question: 'Quel est le PGCD (Plus Grand Commun Diviseur) de 12 et 18?',
                answers: ['2', '3', '6', '9'],
                correct: 2
            },
            {
                question: 'Combien de degrés y a-t-il dans un triangle?',
                answers: ['90', '180', '270', '360'],
                correct: 1
            }
        ]
    }
};

// Global State
let currentQuiz = null;
let currentQuestion = 0;
let userAnswers = [];
let quizStarted = false;

// DOM Elements
const homePage = document.getElementById('home-page');
const quizPage = document.getElementById('quiz-page');
const resultsPage = document.getElementById('results-page');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const questionCounter = document.getElementById('question-counter');
const progressFill = document.getElementById('progress-fill');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Start Quiz
function startQuiz(category) {
    currentQuiz = quizzes[category];
    currentQuestion = 0;
    userAnswers = new Array(currentQuiz.questions.length).fill(null);
    quizStarted = true;

    showPage('quiz-page');
    loadQuestion();
}

// Load Question
function loadQuestion() {
    const question = currentQuiz.questions[currentQuestion];
    questionText.textContent = question.question;
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        
        if (userAnswers[currentQuestion] === index) {
            btn.classList.add('selected');
        }

        btn.onclick = () => selectAnswer(index);
        answersContainer.appendChild(btn);
    });

    updateProgress();
    updateButtonStates();
}

// Select Answer
function selectAnswer(index) {
    userAnswers[currentQuestion] = index;
    loadQuestion();
}

// Next Question
function nextQuestion() {
    if (currentQuestion < currentQuiz.questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        finishQuiz();
    }
}

// Previous Question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// Update Progress
function updateProgress() {
    const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;
    progressFill.style.width = progress + '%';
    questionCounter.textContent = `Question ${currentQuestion + 1}/${currentQuiz.questions.length}`;
}

// Update Button States
function updateButtonStates() {
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.textContent = currentQuestion === currentQuiz.questions.length - 1 ? 'Terminer' : 'Suivant →';
}

// Finish Quiz
function finishQuiz() {
    let correctAnswers = 0;
    const details = [];

    currentQuiz.questions.forEach((question, index) => {
        const isCorrect = userAnswers[index] === question.correct;
        if (isCorrect) correctAnswers++;

        details.push({
            question: question.question,
            userAnswer: userAnswers[index] !== null ? question.answers[userAnswers[index]] : 'Non répondu',
            correctAnswer: question.answers[question.correct],
            isCorrect: isCorrect
        });
    });

    const percentage = Math.round((correctAnswers / currentQuiz.questions.length) * 100);
    const message = getResultMessage(percentage);

    showResults(percentage, message, details);
}

// Get Result Message
function getResultMessage(percentage) {
    if (percentage === 100) return '🎉 Parfait! Vous maîtrisez le sujet!';
    if (percentage >= 80) return '😊 Excellent! Très bonne performance!';
    if (percentage >= 60) return '👍 Bien! Vous avez de bonnes connaissances.';
    if (percentage >= 40) return '📚 À améliorer. Continuez à réviser!';
    return '💪 Gardez courage! Réessayez après révision.';
}

// Show Results
function showResults(percentage, message, details) {
    document.getElementById('score-percentage').textContent = percentage + '%';
    document.getElementById('score-message').textContent = message;

    const resultsDetails = document.getElementById('results-details');
    resultsDetails.innerHTML = '';

    details.forEach((detail, index) => {
        const item = document.createElement('div');
        item.className = 'result-item';
        const icon = detail.isCorrect ? '✅' : '❌';
        item.innerHTML = `
            <span>${icon} Q${index + 1}: ${detail.isCorrect ? 'Correct' : 'Incorrect'}</span>
        `;
        resultsDetails.appendChild(item);
    });

    showPage('results-page');
}

// Go Home
function goHome() {
    quizStarted = false;
    currentQuestion = 0;
    userAnswers = [];
    showPage('home-page');
}

// Show Page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => {
        console.log('Service Worker registration failed:', err);
    });
}