const regioesDF = [
  "Plano Piloto", "Gama", "Taguatinga", "Brazlândia", "Sobradinho",
  "Planaltina", "Paranoá", "Núcleo Bandeirante", "Ceilândia", "Guará",
  "Cruzeiro", "Samambaia", "Santa Maria", "São Sebastião",
  "Recanto das Emas", "Lago Sul", "Lago Norte", "Candangolândia",
  "Águas Claras", "Riacho Fundo I", "Riacho Fundo II",
  "Sudoeste/Octogonal", "Varjão", "Park Way", "SCIA", "Itapoã", "SIA"
];

const cidadesGO = [
  "Águas Lindas de Goiás", "Valparaíso", "Cidade Ocidental",
  "Novo Gama", "Luziânia", "Formosa", "Cristalina", "Santo Antônio do Descoberto"
];

function nextStep(step) {
  const estado = document.getElementById('estado').value;
  if (step === 2 && !estado) return alert("Selecione um Estado primeiro.");

  document.querySelectorAll('.step').forEach(div => {
    div.classList.remove('active');
    div.classList.add('hidden');
  });

  const next = document.getElementById('step' + step);
  next.classList.remove('hidden');
  setTimeout(() => next.classList.add('active'), 50);

  if (step === 2) carregarCidades(estado);
}

function carregarCidades(estado) {
  const cidadeSelect = document.getElementById('cidade');
  cidadeSelect.innerHTML = '<option value="" disabled selected>Selecione uma opção</option>';
  const lista = estado === "DF" ? regioesDF : cidadesGO;
  lista.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    cidadeSelect.appendChild(opt);
  });
}

function mostrarInfo(temCadastro) {
  if (!temCadastro) {
    alert("Acesse o site do SINIR para realizar seu cadastro: https://mtr.sinir.gov.br/primeiro");
    return;
  }

  document.querySelectorAll('.step').forEach(div => {
    div.classList.remove('active');
    div.classList.add('hidden');
  });

  const step5 = document.getElementById('step5');
  step5.classList.remove('hidden');
  setTimeout(() => step5.classList.add('active'), 50);

  const grupo = document.getElementById('grupo').value;
  const info = document.getElementById('info');
  info.innerHTML = gerarTabela(grupo);
}

function gerarTabela(grupo) {
  const baseTransportador = `
    <div class="info-section">
      <h4>Dados do Transportador</h4>
      <table>
        <tr><td>Razão Social:</td><td>Eco Resíduos Hospitalares LTDA</td></tr>
        <tr><td>CNPJ:</td><td>33.565.303/0001-00</td></tr>
        <tr><td>Código Unidade:</td><td>21190</td></tr>
      </table>
    </div>

    <div class="info-section">
      <h4>Dados do Destinador</h4>
      <table>
        <tr><td>Razão Social:</td><td>BGREEN | Brasília - DF</td></tr>
        <tr><td>CNPJ:</td><td>01.568.077/0006-30</td></tr>
        <tr><td>Código Unidade:</td><td>21190</td></tr>
      </table>
    </div>

    <p class="info-footer">Agora que você já tem as informações necessárias, crie seu modelo de MTR.<br>Veja como é simples:</p>
  `;

  const dados = {
    A: `
      <div class="info-section">
        <h4>Dados do Resíduo</h4>
        <table>
          <tr><td>Código IBAMA/Resíduo:</td><td>1801 - Grupo A</td></tr>
          <tr><td>Unidade:</td><td>Quilograma</td></tr>
          <tr><td>Estado físico:</td><td>Sólido</td></tr>
          <tr><td>Classe:</td><td>GRUPO A (RSS)</td></tr>
          <tr><td>Acondicionamento:</td><td>Saco Plástico</td></tr>
          <tr><td>Tecnologia de Tratamento:</td><td>Autoclave</td></tr>
          <tr><td>Número ONU:</td><td>2814</td></tr>
          <tr><td>Classe de Risco:</td><td>6</td></tr>
          <tr><td>Nome Embarque:</td><td>RES SUBSTÂNCIA INFECTANTE, QUE AFETA SERES HUMANOS, N.E.</td></tr>
          <tr><td>Grupo Embalagem:</td><td>N/B</td></tr>
          <tr><td>Observação:</td><td>Declaro que os resíduos perigosos estão adequadamente classificados, embalados, identificados e estivados para suportar os riscos das operações de transporte e que atendem às exigências da regulamentação.</td></tr>
        </table>
      </div>
      ${baseTransportador}
    `,

    B: `
      <div class="info-section">
        <h4>Dados do Resíduo</h4>
        <table>
          <tr><td>Código IBAMA/Resíduo:</td><td>1802 - Grupo B</td></tr>
          <tr><td>Unidade:</td><td>Quilograma</td></tr>
          <tr><td>Estado físico:</td><td>Sólido</td></tr>
          <tr><td>Classe:</td><td>GRUPO B (RSS)</td></tr>
          <tr><td>Acondicionamento:</td><td>Saco Plástico</td></tr>
          <tr><td>Tecnologia de Tratamento:</td><td>Incineração</td></tr>
          <tr><td>Número ONU:</td><td>3077</td></tr>
          <tr><td>Classe de Risco:</td><td>9</td></tr>
          <tr><td>Nome Embarque:</td><td>RES SUB QUE APRESENTA RISCO PARA O MEIO AMBIENTE, SÓLIDA, N.E.</td></tr>
          <tr><td>Grupo Embalagem:</td><td>III</td></tr>
          <tr><td>Observação:</td><td>Contém RSS Grupo B - Sólidos | Declaro que os resíduos perigosos estão adequadamente classificados, embalados, identificados e estivados para suportar os riscos das operações de transporte e que atendem às exigências da regulamentação.</td></tr>
        </table>
      </div>
      ${baseTransportador}
    `,

    E: `
      <div class="info-section">
        <h4>Dados do Resíduo</h4>
        <table>
          <tr><td>Código IBAMA/Resíduo:</td><td>1804 - Grupo E</td></tr>
          <tr><td>Unidade:</td><td>Quilograma</td></tr>
          <tr><td>Estado físico:</td><td>Sólido</td></tr>
          <tr><td>Classe:</td><td>GRUPO E (RSS)</td></tr>
          <tr><td>Acondicionamento:</td><td>Caixa</td></tr>
          <tr><td>Tecnologia de Tratamento:</td><td>Autoclave</td></tr>
          <tr><td>Número ONU:</td><td>2814</td></tr>
          <tr><td>Classe de Risco:</td><td>6</td></tr>
          <tr><td>Nome Embarque:</td><td>RES SUBSTÂNCIA INFECTANTE, QUE AFETA SERES HUMANOS, N.E.</td></tr>
          <tr><td>Grupo Embalagem:</td><td>N/A</td></tr>
          <tr><td>Observação:</td><td>Declaro que os resíduos perigosos estão adequadamente classificados, embalados, identificados e estivados para suportar os riscos das operações de transporte e que atendem às exigências da regulamentação.</td></tr>
        </table>
      </div>
      ${baseTransportador}
    `
  };

  return dados[grupo] || "<p>Selecione um grupo válido.</p>";
}


function resetForm() {
  document.querySelectorAll('.step').forEach(div => {
    div.classList.remove('active');
    div.classList.add('hidden');
  });
  const step1 = document.getElementById('step1');
  step1.classList.remove('hidden');
  setTimeout(() => step1.classList.add('active'), 50);

  document.getElementById('estado').selectedIndex = 0;
  document.getElementById('cidade').innerHTML = '<option value="" disabled selected>Selecione uma opção</option>';
  document.getElementById('grupo').selectedIndex = 0;
  document.getElementById('info').innerHTML = "";
}

// Exibe modal genérico
function openModal(contentHTML) {
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalContent');
  box.innerHTML = contentHTML;
  overlay.classList.remove('hidden');
}

// Fecha modal
function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
}

// Conteúdo dos botões de ajuda
function showSobreNos() {
  openModal(`
    <h3>Sobre Nós</h3>
    <p>A <strong>Eco Hospitalar</strong> atua há mais de 10 anos no segmento de coleta, transporte e tratamento de resíduos de saúde. 
    Comprometida com o meio ambiente e as normas de biossegurança, garantimos o destino correto e seguro dos resíduos.</p>
  `);
}

function showContatos() {
  openModal(`
    <h3>Contatos</h3>
    <p><strong>Eco Hospitalar</strong><br>
    📞 Telefone: (61) 3333-2222<br>
    📧 E-mail: <a href="mailto:contato@ecohospitalar.com.br">contato@ecohospitalar.com.br</a><br>
    📍 Endereço: Brasília - DF</p>
  `);
}

function showTutorial() {
  openModal(`
    <h3>Tutorial de Emissão de MTR</h3>
    <iframe src="https://www.youtube.com/embed/znqU4bCIZlk" allowfullscreen></iframe>
  `);
}

