// Banco de dados de perguntas do Quiz sobre o tema do site
const quizData = [
    {
        question: "1. Qual o principal objetivo do movimento 'Ambientaço'?",
        answers: [
            { text: "Aumentar a produção ignorando a natureza.", correct: false },
            { text: "Equilibrar a força do Agro com a sustentabilidade.", correct: true },
            { text: "Parar totalmente a produção agrícola.", correct: false },
            { text: "Focar apenas na construção de cidades.", correct: false }
        ]
    },
    {
        question: "2. O que a tecnologia aplicada (como drones) traz de benefício?",
        answers: [
            { text: "Apenas gasta mais energia elétrica.", correct: false },
            { text: "Substitui a necessidade de solo.", correct: false },
            { text: "Otimiza o plantio e reduz o desperdício.", correct: true },
            { text: "Não tem utilidade real no campo.", correct: false }
        ]
    },
    {
        question: "3. O sistema que integra floresta e pastagem ajuda em quê?",
        answers: [
            { text: "Protege a biodiversidade e enriquece o solo.", correct: true },
            { text: "Atrai pragas perigosas.", correct: false },
            { text: "Atrapalha a passagem de tratores.", correct: false },
            { text: "Diminui a quantidade de oxigênio.", correct: false }
        ]
    }
];

const questionTextElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const resultContainer = document.getElementById('result-container');
const questionContainer = document.getElementById('question-container');
const resultTextElement = document.getElementById('result-text');
const restartButton = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add('hide');
    questionContainer.classList.remove('hide');
    showQuestion();
}

function showQuestion() {
    clearStatus();
    const currentQuestion = quizData[currentQuestionIndex];
    questionTextElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn-choice');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function clearStatus() {
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === 'true';
    
    if (isCorrect) {
        score++;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionContainer.classList.add('hide');
    resultContainer.classList.remove('hide');
    resultTextElement.innerHTML = `Você acertou <strong>${score}</strong> de <strong>${quizData.length}</strong> perguntas!<br><br>` + 
        (score === quizData.length ? "🏆 Nível: Fazendeiro Mestre Sustentável!" : "🌱 Bom trabalho! Continue aprendendo.");
}

restartButton.addEventListener('click', startQuiz);

// Inicializa o Quiz assim que a página carrega
document.addEventListener('DOMContentLoaded', startQuiz);