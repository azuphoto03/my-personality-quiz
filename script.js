//// 質問と結果のデータを定義します
const quizData = [
    {
        question: "あなたは大人数のパーティーと、少人数の集まり、どちらを好みますか？",
        answers: [
            { text: "大人数のパーティー", score: 10 },
            { text: "少人数の集まり", score: 0 }
        ]
    },
    {
        question: "何か決断をする際、直感と論理、どちらを重視しますか？",
        answers: [
            { text: "直感", score: 10 },
            { text: "論理", score: 0 }
        ]
    },
    {
        question: "あなたは新しい環境や変化に対して、柔軟に対応できるタイプですか？",
        answers: [
            { text: "はい", score: 10 },
            { text: "いいえ", score: 0 }
        ]
    },
    {
        question: "あなたは他人からの批判や否定的なフィードバックに敏感に反応しますか？",
        answers: [
            { text: "はい", score: 0 },
            { text: "いいえ", score: 10 }
        ]
    }
];

const results =,
        title: "あなたは冒険家タイプです！",
        description: "あなたは新しいアイデアや変化を恐れず、常に新しいことに挑戦する冒険心に満ちた人です。直感を信じ、自由に行動することを好みます。"
    },
    {
        scoreRange: [3, 4],
        title: "あなたは穏やかな探求者タイプです。",
        description: "あなたは自分の内面を深く見つめ、物事を論理的に考えることを得意とします。静かな環境で集中力を発揮し、着実に目標を達成していくタイプです。"
    },
    {
        scoreRange: ,
        title: "あなたは堅実なリーダータイプです。",
        description: "あなたは計画を立てて行動し、安定と秩序を重んじます。責任感が強く、周囲から信頼されるリーダーシップを持っています。"
    }
];

let currentQuestionIndex = 0;
let totalScore = 0;

const questionBox = document.getElementById('question-box');
const answersBox = document.getElementById('answers-box');
const quizArea = document.getElementById('quiz-area');
const resultArea = document.getElementById('result-area');
const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');

function startQuiz() {
    currentQuestionIndex = 0;
    totalScore = 0;
    quizArea.style.display = 'block';
    resultArea.style.display = 'none';
    showQuestion();
}

function showQuestion() {
    // 質問と回答を表示
    const currentQuestion = quizData[currentQuestionIndex];
    questionBox.innerHTML = currentQuestion.question;
    answersBox.innerHTML = '';
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add('answer-button');
        button.onclick = () => selectAnswer(answer.score);
        answersBox.appendChild(button);
    });
}

function selectAnswer(score) {
    totalScore += score;

    // 次の質問に進むか、結果を表示するか判定
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizArea.style.display = 'none';
    resultArea.style.display = 'block';

    const finalResult = results.find(result => {
        return totalScore >= result.scoreRange && totalScore <= result.scoreRange[5];
    });

    if (finalResult) {
        resultTitle.textContent = finalResult.title;
        resultDescription.textContent = finalResult.description;
    } else {
        resultTitle.textContent = "結果が見つかりませんでした。";
        resultDescription.textContent = "もう一度お試しください。";
    }
}

// 診断開始
startQuiz();