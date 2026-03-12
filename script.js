// Contas de demonstração
let contas = [
    {numero:1001,pin:"1234",saldo:120000,historico:[]},
    {numero:1002,pin:"4321",saldo:75000,historico:[]},
    {numero:1003,pin:"1111",saldo:50000,historico:[]}
];

// Salvar e carregar histórico local
function salvar(){
    localStorage.setItem("contas",JSON.stringify(contas))
}
function loadContas(){
    let stored = localStorage.getItem("contas")
    if(stored) contas = JSON.parse(stored)
}
loadContas();

function mostrarDinheiro(){
    let money = document.getElementById("money")
    if(!money) return
    money.style.display="block"
    money.style.animation="none"
    money.offsetHeight
    money.style.animation="moneyOut 1s forwards"
    setTimeout(()=>{money.style.display="none"},1500)
}

// Valida PIN
function validarPIN(pin){
    return contas.find(c => c.pin===pin)
}

// Recupera conta logada
function getUsuario(){
    let pin = localStorage.getItem("usuario")
    return contas.find(c=>c.pin===pin)
}

// Logout
function logout(){
    localStorage.removeItem("usuario")
    window.location.href="index.html"
}