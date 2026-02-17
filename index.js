// Affirmations
const affirmations=[
    "You are deeply loved.",
    "You are enough.",
    "Your heart is rare.",
    "You matter more than you think."
    ];
    
    let current=0;
    
    function newAffirmation(){
    current=(current+1)%affirmations.length;
    document.getElementById("affirmation").textContent=affirmations[current];
    }
    
    
    // CAROUSEL
    let thoughtIndex=0;
    const thoughts=document.querySelectorAll(".thought");
    
    function changeThought(i){
    thoughts.forEach(t=>t.classList.remove("active"));
    document.querySelectorAll(".carousel-dot")
    .forEach(d=>d.classList.remove("active"));
    
    thoughts[i].classList.add("active");
    document.querySelectorAll(".carousel-dot")[i].classList.add("active");
    thoughtIndex=i;
    }
    
    setInterval(()=>{
    thoughtIndex=(thoughtIndex+1)%thoughts.length;
    changeThought(thoughtIndex);
    },5000);
    
    
    // MODAL
    function sendComfort(){
    openModal("I'm Here",
    "You're safe. You're loved. Everything will pass. I'm right here.");
    }
    
    function playVoiceNote(){
    openModal("Echoes of Us",
    "Upload your voice note in full version to hear it anytime.");
    }
    
    function openModal(title,text){
    document.getElementById("modal").classList.add("show");
    document.getElementById("modalTitle").innerText=title;
    document.getElementById("modalBody").innerText=text;
    }
    
    function closeModal(){
    document.getElementById("modal").classList.remove("show");
    }
    
    document.getElementById("modal").onclick=e=>{
    if(e.target.id==="modal") closeModal();
    };