// DEMO TOGGLE SIMPLES
const toggleBtn = document.getElementById("toggleBtn");
const pecaDemo = document.getElementById("pecaDemo");
let demoAtivada = false;

toggleBtn.addEventListener("click", function() {
    demoAtivada = !demoAtivada;
    if (demoAtivada) {
        pecaDemo.textContent = "🧩 Ativada!";
        pecaDemo.classList.remove("bloqueada");
        pecaDemo.classList.add("ativa");
        pecaDemo.style.background = "#10b981";
        toggleBtn.textContent = "Desativar";
        toggleBtn.classList.add("ativa");
    } else {
        pecaDemo.textContent = "🔒 Bloqueada";
        pecaDemo.classList.remove("ativa");
        pecaDemo.classList.add("bloqueada");
        pecaDemo.style.background = "#6b7280";
        toggleBtn.textContent = "Ativar";
        toggleBtn.classList.remove("ativa");
    }
});

// CSS dinâmico para a peça demo
const style = document.createElement('style');
style.textContent = `
    .pecaDemo { 
        width: 200px; height: 80px; margin: 0 auto 20px; 
        border-radius: 15px; display: flex; align-items: center; 
        justify-content: center; font-size: 1.4em; font-weight: bold;
        transition: all 0.3s; border: 3px solid #6b7280;
    }
    .pecaDemo.bloqueada { opacity: 0.7; transform: scale(0.95); }
    .pecaDemo.ativa { transform: scale(1.05); box-shadow: 0 10px 30px rgba(16,185,129,0.4); }
`;
document.head.appendChild(style);
