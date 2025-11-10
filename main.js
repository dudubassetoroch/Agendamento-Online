function cadastroUser (){
    let usuario = document.getElementById('usuario').value
    let senha = document.getElementById('senha').value

    localStorage.setItem('usuario', usuario)
    localStorage.setItem('senha', senha)

    window.location.href = "login.html";
}



function login(){
    let user = document.getElementById('userLogin').value
    let password = document.getElementById('senhaLogin').value

    

    let usuarioCorreto = localStorage.getItem('usuario');
    let senhaCorreta = localStorage.getItem('senha');

    if(user === usuarioCorreto && password === senhaCorreta){
        window.location.href = "home.html"
    }else{
        alert("Usuario ou senha incorretos!")
    }
}

window.onload = function (){
    usuarioCorreto = localStorage.getItem('usuario');
    let userHome = document.getElementById('userHome')

    userHome.innerText = `Bem vindo, ${usuarioCorreto}`
}



const inputData = document.getElementById('dataEscolhida');
const dataFormatada = document.getElementById('dataFormatada');

inputData.addEventListener('change', function() {
    const valor = this.value; // formato: yyyy-mm-dd
    if (!valor) {
        dataFormatada.innerText = "";
        return;
    }

    const data = new Date(valor + "T00:00:00"); // evitar erro de fuso horário
    const opcoes = { day: 'numeric', month: 'long', year: 'numeric' };
    const formatada = data.toLocaleDateString('pt-BR', opcoes);

    // Deixa o mês com inicial maiúscula
    const textoFinal = formatada.replace(/^\d{1,2} de (\w)/, (match, p1) => match.replace(p1, p1.toUpperCase()));

    dataFormatada.innerText = textoFinal; // Exemplo: 15 de Novembro de 2025
});



const dataEscolhida = document.getElementById('dataEscolhida');
const btnAgendar = document.getElementById('btnAgendar');
const listaAgendamentos = document.getElementById('listaAgendamentos');

// Função para carregar agendamentos de uma data
function carregarAgendamentos(data) {
  listaAgendamentos.innerHTML = ""; // limpa a lista

  let agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

  // filtra pela data escolhida
  let filtrados = agendamentos.filter(item => item.data === data);

  if (filtrados.length === 0) {
    listaAgendamentos.innerHTML = "<li>Nenhum agendamento para esta data.</li>";
    return;
  }

  // lista cada agendamento
  filtrados.forEach(item => {
    let li = document.createElement('li');
    li.textContent = `${item.hora} - ${item.nome} (${item.servico})`;
    listaAgendamentos.appendChild(li);
  });
}

// Quando mudar a data, carregar agendamentos dela
dataEscolhida.addEventListener('change', () => {
  const data = dataEscolhida.value;
  carregarAgendamentos(data);
});

// Ao clicar em "Agendar"
btnAgendar.addEventListener('click', () => {
  const data = dataEscolhida.value;
  if (!data) {
    alert("Escolha uma data primeiro!");
    return;
  }

  const nome = prompt("Nome do cliente:");
  const hora = prompt("Hora do agendamento (ex: 14:30):");
  const servico = prompt("Serviço a ser feito:");

  if (!nome || !hora || !servico) {
    alert("Todos os campos devem ser preenchidos!");
    return;
  }

  let agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

  agendamentos.push({ nome, hora, servico, data });

  localStorage.setItem('agendamentos', JSON.stringify(agendamentos));

  alert("Agendamento salvo com sucesso!");
  carregarAgendamentos(data);
});
        