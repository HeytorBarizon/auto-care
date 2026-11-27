let clientes = [
  { id: 1, nome: "João Ferreira", telefone: "(32) 99911-2233", veiculo: "Toyota Corolla - Preto" },
  { id: 2, nome: "Maria Souza", telefone: "(32) 98844-5566", veiculo: "Honda HR-V - Branco" },
  { id: 3, nome: "Carlos Almeida", telefone: "(32) 99777-8899", veiculo: "Jeep Compass - Cinza" },
  { id: 4, nome: "Pedro Martins", telefone: "(32) 99123-4567", veiculo: "VW Nivus - Azul" }
];

let servicos = [
  { id: 1, nome: "Polimento Automotivo", duracao: "4h", preco: 450.00 },
  { id: 2, nome: "Lavagem Completa", duracao: "1h30", preco: 120.00 },
  { id: 3, nome: "Higienização Interna", duracao: "3h", preco: 280.00 },
  { id: 4, nome: "Cristalização", duracao: "3h", preco: 350.00 },
  { id: 5, nome: "Vitrificação de Pintura", duracao: "6h", preco: 950.00 }
];

let agendamentos = [
  { id: 1, hora: "08:00", cliente: "João Ferreira", servico: "Polimento Automotivo", valor: 450.00, status: "Concluído" },
  { id: 2, hora: "10:00", cliente: "Maria Souza", servico: "Lavagem Completa", valor: 120.00, status: "Em atendimento" },
  { id: 3, hora: "14:00", cliente: "Carlos Almeida", servico: "Higienização Interna", valor: 280.00, status: "Agendado" },
  { id: 4, hora: "16:00", cliente: "Pedro Martins", servico: "Cristalização", valor: 350.00, status: "Agendado" }
];

const loginForm = document.getElementById("login-form");
const loginScreen = document.getElementById("login-screen");
const appScreen = document.getElementById("app-screen");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("login-user").value.trim();
  const pass = document.getElementById("login-pass").value.trim();

  if (user && pass) {
    loginScreen.classList.add("hidden");
    appScreen.classList.remove("hidden");
    renderAll();
  } else {
    document.getElementById("login-error").textContent = "Preencha usuário e senha.";
  }
});

document.getElementById("btn-logout").addEventListener("click", () => {
  appScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
});

const navButtons = document.querySelectorAll(".nav-btn");
const tabContents = document.querySelectorAll(".tab-content");

const pageTitles = {
  dashboard: ["Dashboard", "Visão geral da operação"],
  clientes: ["Clientes", "Gestão da base de clientes"],
  servicos: ["Serviços", "Catálogo de estética automotiva"],
  agendamentos: ["Agendamentos", "Controle de horários e status"],
  calendario: ["Calendário", "Programação mensal de atendimentos"],
  relatorios: ["Relatórios", "Indicadores financeiros e faturamento"]
};

function switchTab(target) {
  navButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.target === target));
  tabContents.forEach(tab => tab.classList.toggle("active", tab.id === `tab-${target}`));

  document.getElementById("page-title").textContent = pageTitles[target][0];
  document.getElementById("page-subtitle").textContent = pageTitles[target][1];
}

navButtons.forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.target));
});

function formatBRL(val) {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function getBadgeClass(status) {
  if (status === "Concluído") return "badge-concluido";
  if (status === "Em atendimento") return "badge-atendimento";
  return "badge-agendado";
}

function renderAll() {
  renderDashboard();
  renderClientes();
  renderServicos();
  renderAgendamentos();
  renderCalendar();
}

function renderDashboard() {
  document.getElementById("kpi-clientes").textContent = 124 + clientes.length;
  document.getElementById("kpi-servicos").textContent = servicos.length;
  document.getElementById("kpi-agendamentos").textContent = 20 + agendamentos.length;

  const totalExtra = agendamentos.reduce((acc, item) => acc + item.valor, 0);
  document.getElementById("kpi-faturamento").textContent = formatBRL(7550 + totalExtra);

  const todayList = document.getElementById("today-appointments-list");
  todayList.innerHTML = agendamentos.map(item => `
    <div class="appointment-item">
      <div class="apt-left">
        <span class="apt-time">${item.hora}</span>
        <div class="apt-info">
          <strong>${item.cliente}</strong>
          <span>${item.servico}</span>
        </div>
      </div>
      <span class="badge ${getBadgeClass(item.status)}">${item.status}</span>
    </div>
  `).join("");

  const concluidos = agendamentos.filter(a => a.status === "Concluído");
  const totalRealizado = concluidos.reduce((acc, a) => acc + a.valor, 0);
  document.getElementById("rel-concluidos").textContent = concluidos.length;
  document.getElementById("rel-realizado").textContent = formatBRL(totalRealizado);
  document.getElementById("rel-ticket").textContent = concluidos.length
    ? formatBRL(totalRealizado / concluidos.length)
    : "R$ 0,00";
}

function renderClientes() {
  const tbody = document.getElementById("lista-clientes");
  const selectCli = document.getElementById("agd-cliente");

  tbody.innerHTML = clientes.map(c => `
    <tr>
      <td><strong>${c.nome}</strong></td>
      <td>${c.telefone}</td>
      <td>${c.veiculo}</td>
      <td><button class="btn-delete" onclick="deleteCliente(${c.id})"><i class="fa-solid fa-trash"></i></button></td>
    </tr>
  `).join("");

  selectCli.innerHTML = clientes.map(c => `<option value="${c.nome}">${c.nome}</option>`).join("");
}

document.getElementById("form-cliente").addEventListener("submit", (e) => {
  e.preventDefault();
  clientes.push({
    id: Date.now(),
    nome: document.getElementById("cli-nome").value,
    telefone: document.getElementById("cli-telefone").value,
    veiculo: document.getElementById("cli-veiculo").value
  });
  e.target.reset();
  renderAll();
});

function deleteCliente(id) {
  clientes = clientes.filter(c => c.id !== id);
  renderAll();
}

function renderServicos() {
  const tbody = document.getElementById("lista-servicos");
  const selectSrv = document.getElementById("agd-servico");

  tbody.innerHTML = servicos.map(s => `
    <tr>
      <td><strong>${s.nome}</strong></td>
      <td>${s.duracao}</td>
      <td>${formatBRL(s.preco)}</td>
      <td><button class="btn-delete" onclick="deleteServico(${s.id})"><i class="fa-solid fa-trash"></i></button></td>
    </tr>
  `).join("");

  selectSrv.innerHTML = servicos.map(s => `<option value="${s.id}">${s.nome} (${formatBRL(s.preco)})</option>`).join("");
}

document.getElementById("form-servico").addEventListener("submit", (e) => {
  e.preventDefault();
  servicos.push({
    id: Date.now(),
    nome: document.getElementById("srv-nome").value,
    preco: parseFloat(document.getElementById("srv-preco").value),
    duracao: document.getElementById("srv-duracao").value
  });
  e.target.reset();
  renderAll();
});

function deleteServico(id) {
  servicos = servicos.filter(s => s.id !== id);
  renderAll();
}

function renderAgendamentos() {
  const tbody = document.getElementById("lista-agendamentos");
  tbody.innerHTML = agendamentos.map(a => `
    <tr>
      <td><strong>${a.hora}</strong></td>
      <td>${a.cliente}</td>
      <td>${a.servico}</td>
      <td>${formatBRL(a.valor)}</td>
      <td><span class="badge ${getBadgeClass(a.status)}">${a.status}</span></td>
      <td>
        <select onchange="updateStatus(${a.id}, this.value)">
          <option value="Agendado" ${a.status === "Agendado" ? "selected" : ""}>Agendado</option>
          <option value="Em atendimento" ${a.status === "Em atendimento" ? "selected" : ""}>Em atendimento</option>
          <option value="Concluído" ${a.status === "Concluído" ? "selected" : ""}>Concluído</option>
        </select>
      </td>
    </tr>
  `).join("");
}

document.getElementById("form-agendamento").addEventListener("submit", (e) => {
  e.preventDefault();
  const srvId = parseInt(document.getElementById("agd-servico").value);
  const srvObj = servicos.find(s => s.id === srvId);

  agendamentos.push({
    id: Date.now(),
    cliente: document.getElementById("agd-cliente").value,
    servico: srvObj ? srvObj.nome : "Serviço",
    valor: srvObj ? srvObj.preco : 0,
    hora: document.getElementById("agd-hora").value,
    status: document.getElementById("agd-status").value
  });

  agendamentos.sort((a, b) => a.hora.localeCompare(b.hora));
  e.target.reset();
  renderAll();
});

function updateStatus(id, novoStatus) {
  const item = agendamentos.find(a => a.id === id);
  if (item) item.status = novoStatus;
  renderAll();
}

let selectedDay = 20;

function renderCalendar() {
  const grid = document.getElementById("cal-days-grid");
  let html = "";

  for (let i = 0; i < 6; i++) {
    html += `<div></div>`;
  }

  for (let day = 1; day <= 31; day++) {
    html += `<div class="cal-day ${day === selectedDay ? "active" : ""}" onclick="selectCalendarDay(${day})">${day}</div>`;
  }

  grid.innerHTML = html;
  document.getElementById("calendar-summary").innerHTML = `
    <strong>Dia selecionado: ${selectedDay} de Março de 2025</strong> — ${agendamentos.length} serviços programados na agenda.
  `;
}

function selectCalendarDay(day) {
  selectedDay = day;
  renderCalendar();
}