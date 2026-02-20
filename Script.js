const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strength-bar");
const strenghtText = document.getElementById("strengthText");
const btnScan = document.getElementById("btn-scan");
const terminal = document.getElementById("terminal");

function addlog(mensagem){
    const nova_linha = document.createElement('div');
    nova_linha.className = "log-entry";
    nova_linha.innerText =`> ${mensagem}`
    terminal.appendChild(nova_linha);

    terminal.scrollTop = terminal.scrollHeight;
}

passwordInput.addEventListener('keyup', () => {
    const senha = passwordInput.value;

    let força = 0;

    if (senha.length > 5){
        força += 30
    }
    if (String(senha).match(/[A-Z]/)){ // verifica maiúsculas  minusculas
        força += 30;
    }

    if (String(senha).match(/[0-9]/)){// verifica a presença de números
        força += 20;
    }

    if (String(senha).match(/[^A-za-z0-9]/)) {// verificação de simbolos ex.: #$&
        força += 20
    }

    strengthBar.style.width = força + '%';

    if(força < 40 ){
        strengthBar.style.backgroundColor = "#ff3e3e";
        strenghtText.innerText = "Segurança Fraca";
    } else if (força < 80 ){
        strengthBar.style.backgroundColor = "#f7e017";
        strenghtText.innerText = "Segurança Média";
    } else {
        strengthBar.style.backgroundColor = "#00ff41";
        strenghtText.innerText = "Segurança Alta"
    }
})

btnScan.addEventListener('click', () => {
    btnScan.disable = true;
    btnScan.innerText = " Escaneando ...";

    addlog("Iniciando varredura de portas ...")
    setTimeout(() => {
        addlog("Analisando tráfego de rede suspeito ...")
    }, 1000)

    
    setTimeout(() => {
        addLog("Firewall ativo. Nenhum perigo detectado...");
        btnScan.disabled = false;
        btnScan.innerText = "Iniciar Scan de Vulnerabilidades";
    }, 3000)
})