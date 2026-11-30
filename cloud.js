const questions = [
    { q: "What is Cloud Computing?", options: ["Storing data on local PC", "Delivering computing services over internet", "Making clouds", "Offline storage"], answer: 1 },
    { q: "Which is an example of SaaS?", options: ["Google Drive", "AWS EC2", "Google Cloud Platform", "Microsoft Azure"], answer: 0 },
    { q: "Which is an example of IaaS?", options: ["Gmail", "Google Docs", "Amazon EC2", "Dropbox"], answer: 2 },
    { q: "Which is an example of PaaS?", options: ["Heroku", "Gmail", "AWS S3", "Google Drive"], answer: 0 },
    { q: "What does AWS stand for?", options: ["Amazon Web Services", "Amazon Web System", "Advanced Web Services", "Amazon World Services"], answer: 0 },
    { q: "Which cloud is used by only one organization?", options: ["Public Cloud", "Private Cloud", "Hybrid Cloud", "Community Cloud"], answer: 1 },
    { q: "What is the combination of Public + Private Cloud called?", options: ["Hybrid Cloud", "Multi Cloud", "Community Cloud", "Personal Cloud"], answer: 0 },
    { q: "Which service provides storage in Cloud?", options: ["Amazon S3", "EC2", "Lambda", "RDS"], answer: 0 },
    { q: "What is Virtualization in Cloud?", options: ["Creating virtual version of hardware", "Making virus", "Creating website", "Deleting data"], answer: 0 },
    { q: "Which is a benefit of Cloud Computing?", options: ["Pay as you go", "Need high hardware", "No internet needed", "Data loss"], answer: 0 }
];

let current = 0;
let score = 0;
let selected = -1;

function startQuiz(){
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";
    showQuestion();
}
function showQuestion(){
    selected = -1;
    let q = questions[current];
    document.getElementById("question-no").innerText = `Question ${current+1} / ${questions.length}`;
    document.getElementById("question").innerText = q.q;
    let optDiv = document.getElementById("options");
    optDiv.innerHTML = "";
    q.options.forEach((opt, i) => {
        let btn = document.createElement("button");
        btn.innerText = opt;
        btn.className = "opt-btn";
        btn.onclick = () => {
            selected = i;
            document.querySelectorAll(".opt-btn").forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
        };
        optDiv.appendChild(btn);
    });
}
function nextQuestion(){
    if(selected === -1){ alert("Please select one option!"); return; }
    if(selected === questions[current].answer) score++;
    current++;
    if(current < questions.length) showQuestion();
    else {
        document.getElementById("quiz-screen").style.display = "none";
        document.getElementById("result-screen").style.display = "block";
        document.getElementById("score").innerText = `${score} / ${questions.length}`;
        document.getElementById("message").innerText = score >= 7 ? "Excellent! ☁️" : score >= 4 ? "Good, Keep Practicing!" : "Try Again!";
    }
}