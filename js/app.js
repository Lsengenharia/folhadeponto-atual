window.onload = function() {
        const hoje = new Date();
        document.getElementById('data').valueAsDate = hoje;
        carregarDados();
    };

    function registrarAgora(id) {
        const agora = new Date();
        const horas = String(agora.getHours()).padStart(2, '0');
        const minutos = String(agora.getMinutes()).padStart(2, '0');
        const horario = `${horas}:${minutos}`;
        document.getElementById(id).value = horario;
        salvarDados();
    }

    function salvarDados() {
        const dados = {
            nome: document.getElementById('nome').value,
            entrada: document.getElementById('entrada').value,
            saida_almoco: document.getElementById('saida_almoco').value,
            entrada_almoco: document.getElementById('entrada_almoco').value,
            saida: document.getElementById('saida').value
        };
        localStorage.setItem('ponto_dados', JSON.stringify(dados));
    }

    function carregarDados() {
        const dadosSalvos = localStorage.getItem('ponto_dados');
        if (dadosSalvos) {
            const dados = JSON.parse(dadosSalvos);
            document.getElementById('nome').value = dados.nome || "";
            document.getElementById('entrada').value = dados.entrada || "09:00";
            document.getElementById('saida_almoco').value = dados.saida_almoco || "";
            document.getElementById('entrada_almoco').value = dados.entrada_almoco || "";
            document.getElementById('saida').value = dados.saida || "18:00";
        }
    }

    function gerarPDF() {
        const nome = document.getElementById('nome').value || "Não informado";
        const data = document.getElementById('data').value;
        const entrada = document.getElementById('entrada').value || "--:--";
        const saida_almoco = document.getElementById('saida_almoco').value || "--:--";
        const entrada_almoco = document.getElementById('entrada_almoco').value || "--:--";
        const saida = document.getElementById('saida').value || "--:--";

        const dataFormatada = data ? data.split('-').reverse().join('/') : "Não informada";

        const element = document.createElement('div');
        element.innerHTML = `
            <div id="pdf-content">
                <div class="pdf-header">
                    <h1 style="margin:0; color:#2563eb;">Relatório de Ponto Diário</h1>
                    <p style="margin:5px 0; color:#64748b;">Comprovante de registro de horários</p>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Funcionário:</span>
                    <span>${nome}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Data do Registro:</span>
                    <span>${dataFormatada}</span>
                </div>
                <br>
                <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px;">
                    <div class="info-row">
                        <span class="info-label">Horário de Entrada:</span>
                        <span style="font-weight: bold;">${entrada}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Saída para Almoço:</span>
                        <span style="font-weight: bold;">${saida_almoco}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Retorno do Almoço:</span>
                        <span style="font-weight: bold;">${entrada_almoco}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Horário de Saída:</span>
                        <span style="font-weight: bold;">${saida}</span>
                    </div>
                </div>
                
                <div class="signature-area">
                    <div class="signature-line">
                        Assinatura do Funcionário<br>
                        <small>(Documento gerado em ${new Date().toLocaleString('pt-BR')})</small>
                    </div>
                </div>
            </div>
        `;

        const opt = {
            margin:       0.5,
            filename:     `ponto_${nome.replace(/\s+/g, '_')}_${data}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        setTimeout(() => {
            html2pdf().set(opt).from(element).save();
        }, 100);
    }