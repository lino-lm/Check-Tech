function mostrarMensagem(mensagem, tipo = "erro") {

    let container = document.getElementById("mensagemSistema");

    if (!container) {

        container = document.createElement("div");
        container.id = "mensagemSistema";

        document.body.appendChild(container);

    }

    container.textContent = mensagem;
    container.className = `mensagem-sistema ${tipo}`;

    container.style.display = "block";

    clearTimeout(container.timeout);

    container.timeout = setTimeout(() => {

        container.style.display = "none";

    }, 4000);

}

// ========================================
// LOGIN DO ALUNO
// ========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email =
            document.getElementById("email").value.trim();

        const senha =
            document.getElementById("senha").value;

        const serie =
            document.getElementById("serie").value;

        try {

            const resposta = await fetch("/api/login", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    senha: senha,
                    serie: serie
                })
            });

            const dados = await resposta.json();

            if (dados.sucesso) {
                    
                sessionStorage.setItem(
                        "mensagemCheckTech",
                        JSON.stringify({
                            texto: "Login realizado com sucesso!",
                            tipo: "sucesso"
                        })
                    );

                window.location.href = "/computador";

            } else {

            mostrarMensagem(
                dados.mensagem || "E-mail, senha ou série incorretos.",
                "erro"
            );

            }

        } catch (erro) {

            console.error("Erro no login:", erro);

            mostrarMensagem(
                "Não foi possível conectar ao servidor.",
                "erro"
            );

        }

    });

}



// ========================================
// CADASTRO
// ========================================

const cadastroForm =
    document.getElementById("cadastroForm");

if (cadastroForm) {

    cadastroForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const nome =
            document.getElementById("nome").value.trim();

        const email =
            document.getElementById("emailCadastro")
                .value.trim();

        const senha =
            document.getElementById("senhaCadastro")
                .value;

        const serie =
            document.getElementById("serieCadastro")
                .value;

        try {

            const resposta = await fetch("/api/cadastro", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    nome: nome,
                    email: email,
                    senha: senha,
                    serie: serie
                })
            });

            const dados = await resposta.json();

            if (dados.sucesso) {

            sessionStorage.setItem(
                "mensagemCheckTech",
                JSON.stringify({
                    texto: "Conta criada com sucesso!",
                    tipo: "sucesso"
                })
            );
                window.location.href = "/";

            } else {

                mostrarMensagem(
                    dados.mensagem || "Não foi possível criar a conta.",
                    "erro"
                );

            }

        } catch (erro) {

            mostrarMensagem(
                "Não foi possível conectar ao servidor.",
                "erro"
            );

            console.error("Erro no cadastro:", erro);


        }

    });

}



// ========================================
// NAVEGAÇÃO
// ========================================

function irParaCadastro() {

    window.location.href = "/cadastro";

}


function voltarLogin() {

    window.location.href = "/";

}


function souProfessor() {

    window.location.href = "/login-professor";

}
// ========================================
// CADASTRO DO PROFESSOR
// ========================================

const professorCadastroForm =
    document.getElementById("professorCadastroForm");

if (professorCadastroForm) {

    professorCadastroForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const nome =
                document.getElementById(
                    "professorNome"
                ).value.trim();

            const email =
                document.getElementById(
                    "professorCadastroEmail"
                ).value.trim();

            const senha =
                document.getElementById(
                    "professorCadastroSenha"
                ).value;

            const codigo =
                document.getElementById(
                    "professorCodigo"
                ).value.trim();


            try {

                const resposta =
                    await fetch(
                        "/api/cadastro-professor",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                nome: nome,
                                email: email,
                                senha: senha,
                                codigo: codigo
                            })
                        }
                    );


                const dados =
                    await resposta.json();


                if (dados.sucesso) {

                                        sessionStorage.setItem(
                        "mensagemCheckTech",
                        JSON.stringify({
                            texto: "Conta de professor criada com sucesso!",
                            tipo: "sucesso"
                        })
                    );

                    window.location.href =
                        "/login-professor";

                } else {

                    mostrarMensagem(
                        dados.mensagem || "Não foi possível criar a conta.",
                        "erro"
                    );
                }

            } catch (erro) {

                mostrarMensagem(
                    "Não foi possível conectar ao servidor.",
                    "erro"
                );

                console.error(
                    "Erro no cadastro do professor:",
                    erro
                );
            }

    
    });

}


function irParaCadastroProfessor() {

    window.location.href =
        "/cadastro-professor";

}


function voltarLoginProfessor() {

    window.location.href =
        "/login-professor";

}


// ========================================
// COMPUTADOR
// ========================================

const selectComputador =
    document.getElementById("computador");


if (selectComputador) {

    async function carregarComputadores() {

        try {

            const resposta =
                await fetch("/api/computadores");

            const dados =
                await resposta.json();

            if (!dados.sucesso) {

                mostrarMensagem(
    "Não foi possível carregar os computadores.",
    "erro"
);

                return;

            }

            selectComputador.innerHTML = "";

            const opcaoInicial =
                document.createElement("option");

            opcaoInicial.value = "";

            opcaoInicial.textContent =
                "Selecione um computador";

            opcaoInicial.disabled = true;
            opcaoInicial.selected = true;

            selectComputador.appendChild(
                opcaoInicial
            );


            dados.computadores.forEach(
                function(computador) {

                    const opcao =
                        document.createElement("option");

                    opcao.value = computador;

                    opcao.textContent = computador;

                    selectComputador.appendChild(
                        opcao
                    );

                }
            );

        } catch (erro) {

            console.error(
                "Erro ao carregar computadores:",
                erro
            );

            mostrarMensagem(
    "Não foi possível carregar os computadores.",
    "erro"
);
        }

    }

    carregarComputadores();

}


function continuarComputador() {

    const computador =
        document.getElementById("computador").value;

    if (!computador) {

       mostrarMensagem(
    "Selecione um computador para continuar.",
    "aviso"
);

        return;

    }

    localStorage.setItem(
        "computador",
        computador
    );

    window.location.href = "/checklist";

}


// ========================================
// RENDERIZAR EQUIPAMENTOS
// ========================================

function renderizarEquipamentos(equipamentos) {

    const container = document.getElementById("equipamentosContainer");

    if (!container) return;

    container.innerHTML = "";

    const lista = Array.from({ length: 30 }, function(_, indice) {

        const numero = String(indice + 1).padStart(2, "0");
        const nome = "PC-" + numero;

        return equipamentos.find(function(item) {
            return item.computador === nome;
        }) || {
            computador: nome,
            status: "sem_verificacao",
            ultima_verificacao: null
        };

    });

    let totalProblemas = 0;
    let totalPendentes = 0;

    lista.forEach(function(equipamento) {

        const status = equipamento.status;

        if (status === "problema") totalProblemas++;
        if (status === "sem_verificacao") totalPendentes++;

        const card = document.createElement("div");

        card.className = "equipment-card " + status;

        let textoStatus = "Funcionando normalmente";

        if (status === "problema") {
            textoStatus = "Problema identificado";
        }

        if (status === "sem_verificacao") {
            textoStatus = "Sem verificação";
        }

        card.innerHTML = `
            <div class="equipment-card-top">
                <strong>${escapeHtml(equipamento.computador)}</strong>
                <span class="equipment-status-label">
                    ${textoStatus}
                </span>
            </div>
        `;

        const ultima = equipamento.ultima_verificacao;

        if (ultima) {

            const info = document.createElement("p");

            info.textContent =
                "Última verificação: " +
                formatarDataCompleta(ultima.data);

            card.appendChild(info);

        } else {

            const info = document.createElement("p");

            info.textContent = "Nenhum registro encontrado.";

            card.appendChild(info);

        }

        if (ultima) {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "verification-details-button";
            botao.textContent = "Ver última verificação";

            botao.addEventListener("click", function() {
                abrirDetalhesVerificacao(ultima);
            });

            card.appendChild(botao);

        }

        container.appendChild(card);

    });

    document.getElementById("equipmentTotal").textContent = lista.length;
    document.getElementById("equipmentProblems").textContent = totalProblemas;
    document.getElementById("equipmentPending").textContent = totalPendentes;

}



// ========================================
// MOSTRAR COMPUTADOR NO CHECKLIST
// ========================================

const pcSelecionado =
    document.getElementById("pcSelecionado");


if (pcSelecionado) {

    const computador =
        localStorage.getItem("computador");

    if (computador) {

        pcSelecionado.textContent =
            computador;

    }

}



// ========================================
// CHECKLIST
// ========================================

const checklistForm =
    document.getElementById("checklistForm");


if (checklistForm) {

    checklistForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const computador =
                localStorage.getItem("computador");


            if (!computador) {

               mostrarMensagem(
    "Nenhum computador foi selecionado. Escolha um antes de continuar.",
    "aviso"
);

                window.location.href =
                    "/computador";

                return;

            }


            const notebookSelecionado =
                document.querySelector(
                    'input[name="notebook"]:checked'
                );

            const mouseSelecionado =
                document.querySelector(
                    'input[name="mouse"]:checked'
                );

            const bateriaSelecionada =
                document.querySelector(
                    'input[name="bateria"]:checked'
                );

            const carregadorSelecionado =
                document.querySelector(
                    'input[name="carregador"]:checked'
                );

            const mouseCarregadoSelecionado =
                document.querySelector(
                    'input[name="mouse_carregado"]:checked'
                );


            if (
                !notebookSelecionado ||
                !mouseSelecionado ||
                !bateriaSelecionada ||
                !carregadorSelecionado ||
                !mouseCarregadoSelecionado
            ) {

               mostrarMensagem(
    "Responda todos os itens do checklist.",
    "aviso"
);

                return;

            }


            const notebook =
                notebookSelecionado.value === "true";

            const mouse =
                mouseSelecionado.value === "true";

            const bateria =
                bateriaSelecionada.value === "true";

            const carregador =
                carregadorSelecionado.value === "true";

            const mouseCarregado =
                mouseCarregadoSelecionado.value === "true";


            const observacoes =
                document.getElementById("observacoes")
                    .value.trim();


            try {

                const resposta =
                    await fetch("/api/checklist", {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            computador: computador,

                            notebook: notebook,

                            mouse: mouse,

                            bateria: bateria,

                            carregador: carregador,

                            mouse_carregado:
                                mouseCarregado,

                            observacoes:
                                observacoes

                        })

                    });


                const dados =
                    await resposta.json();


                if (dados.sucesso) {

                    window.location.href =
                        "/sucesso";

                } else {

                   mostrarMensagem(
    dados.mensagem || "Erro ao enviar checklist.",
    "erro"
);

                }

            } catch (erro) {

                console.error(
                    "Erro no checklist:",
                    erro
                );

               mostrarMensagem(
    "Não foi possível enviar o checklist.",
    "erro"
);

            }

        }
    );

}



// ========================================
// VOLTAR AO INÍCIO
// ========================================

function voltarInicio() {

    localStorage.removeItem("computador");

    window.location.href = "/";

}



// ========================================
// LOGIN DO PROFESSOR
// ========================================

const professorLoginForm =
    document.getElementById("professorLoginForm");


if (professorLoginForm) {

    professorLoginForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "professorEmail"
                ).value.trim();


            const senha =
                document.getElementById(
                    "professorSenha"
                ).value;


            try {

                const resposta =
                    await fetch(
                        "/api/login-professor",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                email: email,
                                senha: senha
                            })
                        }
                    );


                const dados =
                    await resposta.json();


                if (dados.sucesso) {

                    window.location.href =
                        "/professor";

                } else {

                   mostrarMensagem(
    dados.mensagem || "Não foi possível entrar.",
    "erro"
);

                }

            } catch (erro) {

                console.error(
                    "Erro no login do professor:",
                    erro
                );

                mostrarMensagem(
    "Não foi possível conectar ao servidor.",
    "erro"
);

            }

        }
    );

}



// ========================================
// HUB 2.0 - NAVEGAÇÃO E FILTROS
// ========================================

let filtroTurmaAtual = "todas";

let dadosHub = {
    equipamentos: [],
    problemas: [],
    comentarios: [],
    verificacoes: []
};


// ========================================
// NAVEGAÇÃO ENTRE AS TELAS
// ========================================

function abrirTelaProfessor(tela) {

    const telas = {
        dashboard: "viewDashboard",
        equipamentos: "viewEquipamentos",
        comentarios: "viewComentarios",
        verificacoes: "viewVerificacoes"
    };

    const idTela = telas[tela];

    if (!idTela) return;

    // Esconde todas as telas
    document.querySelectorAll(".professor-view").forEach(function(secao) {
        secao.classList.remove("active");
    });

    // Mostra a tela selecionada
    const telaSelecionada = document.getElementById(idTela);

    if (!telaSelecionada) return;

    telaSelecionada.classList.add("active");

    // Atualiza a seleção da sidebar
    document.querySelectorAll(".sidebar-item[data-section]").forEach(function(botao) {
        botao.classList.toggle(
            "active",
            botao.dataset.section === tela
        );
    });

    // Volta ao topo
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Atualiza o conteúdo da tela selecionada
    if (tela === "equipamentos") {
        renderizarEquipamentos(dadosHub.equipamentos || []);
    }

    if (tela === "comentarios") {
        renderizarComentarios(dadosHub.comentarios || []);
    }

    if (tela === "verificacoes") {
        renderizarVerificacoes(dadosHub.verificacoes || []);
    }

    if (tela === "dashboard") {
    renderizarResumoDashboard();
    }

}


// ========================================
// EVENTOS DOS FILTROS
// ========================================


function filtrarPorStatus(verificacoes) {

    if (!Array.isArray(verificacoes)) {
        return [];
    }

    if (filtroStatusAtual === "problemas") {
        return verificacoes.filter(function(verificacao) {
            return verificacao.tem_problema === true ||
                (Array.isArray(verificacao.problemas) &&
                verificacao.problemas.length > 0);
        });
    }

    if (filtroStatusAtual === "normal") {
        return verificacoes.filter(function(verificacao) {
            return verificacao.tem_problema === false &&
                (!Array.isArray(verificacao.problemas) ||
                verificacao.problemas.length === 0);
        });
    }

    return verificacoes;
}


function filtrarPorTurma(registros) {

    if (!Array.isArray(registros)) {
        return [];
    }

    if (typeof filtroTurmaAtual === "undefined" ||
        filtroTurmaAtual === "todas") {
        return registros;
    }

    return registros.filter(function(registro) {
        return registro.serie === filtroTurmaAtual;
    });

}

const filtroTurma = document.getElementById("filtroTurma");

if (filtroTurma) {

    filtroTurma.addEventListener("change", function() {

        filtroTurmaAtual = this.value;

        renderizarVerificacoes(dadosHub.verificacoes);

    });

}


const filtroStatusElement = document.getElementById("filtroStatus");

if (filtroStatusElement) {

    filtroStatusElement.addEventListener("change", function() {

        filtroStatusAtual = this.value;

        renderizarVerificacoes(dadosHub.verificacoes);

    });

}



// ========================================
// HUB DO PROFESSOR
// ========================================

const professorBody =
    document.querySelector(".professor-body");

if (professorBody) {
    carregarDashboardProfessor();
}


async function carregarDashboardProfessor() {

    try {

        const resposta = await fetch(
            "/api/professor/dashboard"
        );

        // Verifica se a sessão do professor é válida.
        if (
            resposta.status === 401 ||
            resposta.status === 403
        ) {

            window.location.href =
                "/login-professor";

            return;

        }

        const dados = await resposta.json();

        if (!resposta.ok || !dados.sucesso) {

            throw new Error(
                dados.mensagem ||
                "Não foi possível carregar o Hub."
            );

        }


        // ====================================
        // PROFESSOR
        // ====================================

        const nome =
            dados.professor?.nome || "Professor";

        const email =
            dados.professor?.email || "Área do Professor";


        const teacherName =
            document.getElementById("teacherName");

        const teacherEmail =
            document.getElementById("teacherEmail");

        const teacherAvatar =
            document.getElementById("teacherAvatar");


        if (teacherName) {
            teacherName.textContent = nome;
        }

        if (teacherEmail) {
            teacherEmail.textContent = email;
        }

        if (teacherAvatar) {

            const iniciais = nome
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map(parte =>
                    parte.charAt(0).toUpperCase()
                )
                .join("");

            teacherAvatar.textContent =
                iniciais || "P";

                        const profileTeacherName = document.getElementById(
            "profileTeacherName"
        );

        const profileTeacherEmail = document.getElementById(
            "profileTeacherEmail"
        );

        const profileTeacherAvatar = document.getElementById(
            "profileTeacherAvatar"
        );

        if (profileTeacherName) {
            profileTeacherName.textContent = nome;
        }

        if (profileTeacherEmail) {
            profileTeacherEmail.textContent = email;
        }

        if (profileTeacherAvatar) {
            profileTeacherAvatar.textContent =
                teacherAvatar?.textContent || "P";
        }
        }


        // ====================================
        // ESTATÍSTICAS
        // ====================================

        const totalPcs =
            document.getElementById("totalPcs");

        const problemasPcs =
            document.getElementById("problemasPcs");

        const ultimaChecagem =
            document.getElementById("ultimaChecagem");


        if (totalPcs) {
            totalPcs.textContent =
                dados.total_pcs ?? 0;
        }

        if (problemasPcs) {
            problemasPcs.textContent =
                dados.problemas_pcs ?? 0;
        }

        if (ultimaChecagem) {
            ultimaChecagem.textContent =
                formatarTempo(dados.ultima_checagem);
        }


       
// ====================================
// PAINÉIS - DADOS DO HUB 2.0
// ====================================


// ====================================
// DADOS DO HUB 2.0
// ====================================

dadosHub.equipamentos = dados.equipamentos || [];

dadosHub.problemas = dados.problemas || [];

dadosHub.comentarios = dados.comentarios || [];

dadosHub.verificacoes =
    dados.verificacoes ||
    dados.ultimas_verificacoes ||
    [];


renderizarProblemas(dadosHub.problemas);

renderizarComentarios(dadosHub.comentarios);

renderizarVerificacoes(dadosHub.verificacoes);

renderizarEquipamentos(dadosHub.equipamentos);

renderizarResumoDashboard();


    } catch (erro) {

        console.error(
            "Erro ao carregar dashboard:",
            erro
        );

        alert(
            erro.message ||
            "Não foi possível carregar os dados do Hub."
        );

    }

}



// ========================================
// HUB 2.0 - ATUALIZAÇÃO MANUAL
// ========================================

async function atualizarDashboardProfessor() {

    const botao =
        document.getElementById("refreshDashboard");

    if (botao) {
        botao.disabled = true;
        botao.textContent = "Atualizando...";
    }

    try {

        await carregarDashboardProfessor();

    } finally {

        if (botao) {
            botao.disabled = false;
            botao.textContent = "↻ Atualizar dados";
        }

    }

}



// ========================================
// PROBLEMAS
// ========================================

function renderizarProblemas(problemas) {

    const container =
        document.getElementById(
            "problemasContainer"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";
    problemas = filtrarPorTurma(problemas);

    if (!problemas.length) {

        container.innerHTML = `
            <div class="panel-empty">
                Nenhum problema encontrado.
            </div>
        `;

        return;

    }


    problemas.forEach(
        function(registro) {

            const listaProblemas =
                registro.problemas || [];


            listaProblemas.forEach(
                function(problema) {

                    const item =
                        document.createElement(
                            "div"
                        );


                    item.className =
                        "problem-item";


                    item.innerHTML = `

                        <span class="problem-pc">
                            ${escapeHtml(
                                registro.computador ||
                                "--"
                            )}
                        </span>

                        <span class="problem-description">
                            ${escapeHtml(
                                problema
                            )}
                        </span>

                    `;


                    container.appendChild(item);

                }
            );

        }
    );


    if (!container.children.length) {

        container.innerHTML = `
            <div class="panel-empty">
                Nenhum problema encontrado.
            </div>
        `;

    }

}



// ========================================
// COMENTÁRIOS
// ========================================

function renderizarComentarios(comentarios) {

    const container =
        document.getElementById(
            "comentariosContainer"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";
    comentarios = filtrarPorTurma(comentarios);

    if (!comentarios.length) {

        container.innerHTML = `
            <div class="panel-empty">
                Nenhum comentário registrado.
            </div>
        `;

        return;

    }


    comentarios.forEach(
        function(comentario) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "comment-item";


            item.innerHTML = `

                <div class="comment-header">

                    ${escapeHtml(
                        comentario.computador ||
                        "--"
                    )}

                    /

                    ${escapeHtml(
                        comentario.aluno ||
                        "Aluno"
                    )}

                </div>


                <div class="comment-text">

                    ${escapeHtml(
                        comentario.observacoes ||
                        ""
                    )}

                </div>

            `;


            container.appendChild(item);

        }
    );

}




// ========================================
// ÚLTIMAS VERIFICAÇÕES - HUB 2.0
// ========================================
// ========================================
// FILTRO POR STATUS
// ========================================

const filtroStatus = document.getElementById("filtroStatus");

let filtroStatusAtual = "todas";

function renderizarVerificacoes(verificacoes) {

    const container =
        document.getElementById("verificacoesContainer");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    verificacoes = filtrarPorTurma(verificacoes);
    verificacoes = filtrarPorStatus(verificacoes);  
    verificacoes.sort(function(a, b) {

    return new Date(b.data || 0) -
           new Date(a.data || 0);

});

    if (!verificacoes.length) {

        container.innerHTML = `
            <div class="panel-empty">
                Nenhuma verificação encontrada.
            </div>
        `;

        return;
    }

    verificacoes.forEach(function(verificacao) {

        const item = document.createElement("div");

        const problemas =
            Array.isArray(verificacao.problemas)
                ? verificacao.problemas
                : [];

        const temProblema = problemas.length > 0;

        item.className = temProblema
            ? "verification-item has-problem"
            : "verification-item";

        const computador =
            escapeHtml(verificacao.computador || "--");

        const aluno =
            escapeHtml(verificacao.aluno || "Aluno");

        const serie =
            escapeHtml(verificacao.serie || "--");

        const status = temProblema
            ? "Problema identificado"
            : "Sem problemas registrados";

        item.innerHTML = `

            <div class="verification-pc">
                ${computador}
            </div>

            <div class="verification-status">
                ${aluno} • ${serie}
            </div>

            <div class="verification-status">
                ${status}
            </div>

            <div class="verification-date">
                ${escapeHtml(
                    formatarDataCompleta(verificacao.data)
                )}
            </div>

            <button
                type="button"
                class="verification-details-button"
            >
                Ver detalhes
            </button>

        `;

        const botao =
            item.querySelector(".verification-details-button");

        botao.addEventListener("click", function(event) {

            event.stopPropagation();

            abrirDetalhesVerificacao(verificacao);

        });

        item.addEventListener("click", function() {

            abrirDetalhesVerificacao(verificacao);

        });

        container.appendChild(item);

    });

}


// ========================================
// ABRIR DETALHES DA VERIFICAÇÃO
// ========================================

function abrirDetalhesVerificacao(verificacao) {

    const modal =
        document.getElementById("verificationModal");

    const corpo =
        document.getElementById("verificationModalBody");

    if (!modal || !corpo) {
        return;
    }

    const equipamentos = [
        ["Notebook", verificacao.notebook],
        ["Mouse", verificacao.mouse],
        ["Bateria", verificacao.bateria],
        ["Carregador", verificacao.carregador],
        ["Mouse carregado", verificacao.mouse_carregado]
    ];

    const problemas =
        Array.isArray(verificacao.problemas)
            ? verificacao.problemas
            : [];

    const dataFormatada =
        formatarDataCompleta(verificacao.data);

    corpo.innerHTML = `

        <section class="detail-section">

            <h3>Informações gerais</h3>

            <div class="detail-info">

                <div class="detail-field">
                    <span>Computador</span>
                    <strong id="detailComputador"></strong>
                </div>

                <div class="detail-field">
                    <span>Aluno</span>
                    <strong id="detailAluno"></strong>
                </div>

                <div class="detail-field">
                    <span>Turma</span>
                    <strong id="detailSerie"></strong>
                </div>

                <div class="detail-field">
                    <span>Data e horário</span>
                    <strong id="detailData"></strong>
                </div>

            </div>

        </section>


        <section class="detail-section">

            <h3>Equipamentos</h3>

            <div id="detailEquipamentos"></div>

        </section>


        <section class="detail-section">

            <h3>Problemas identificados</h3>

            <div id="detailProblemas"></div>

        </section>


        <section class="detail-section">

            <h3>Observações do aluno</h3>

            <div class="detail-observation" id="detailObservacoes"></div>

        </section>

    `;


    document.getElementById("detailComputador").textContent =
        verificacao.computador || "--";

    document.getElementById("detailAluno").textContent =
        verificacao.aluno || "Não informado";

    document.getElementById("detailSerie").textContent =
        verificacao.serie || "--";

    document.getElementById("detailData").textContent =
        dataFormatada;


    const equipamentosContainer =
        document.getElementById("detailEquipamentos");

    equipamentos.forEach(function(equipamento) {

        const nome = equipamento[0];
        const valor = equipamento[1];

        let texto = "Não informado";
        let classe = "";

        if (valor === true || valor === "true") {
            texto = "OK";
            classe = "ok";
        }

        else if (valor === false || valor === "false") {
            texto = "Problema";
            classe = "problem";
        }

        const linha = document.createElement("div");

        linha.className = `equipment-status ${classe}`;

        const nomeElemento =
            document.createElement("span");

        nomeElemento.textContent = nome;

        const statusElemento =
            document.createElement("strong");

        statusElemento.textContent = texto;

        linha.appendChild(nomeElemento);
        linha.appendChild(statusElemento);

        equipamentosContainer.appendChild(linha);

    });


    const problemasContainer =
        document.getElementById("detailProblemas");

    if (problemas.length) {

        const lista = document.createElement("ul");

        problemas.forEach(function(problema) {

            const li = document.createElement("li");

            li.textContent = problema;

            lista.appendChild(li);

        });

        problemasContainer.appendChild(lista);

    } else {

        problemasContainer.textContent =
            "Nenhum problema identificado.";

        problemasContainer.className = "detail-empty";

    }


    document.getElementById("detailObservacoes").textContent =
        verificacao.observacoes || "Nenhuma observação registrada.";


    modal.classList.add("open");

}


// ========================================
// FECHAR DETALHES
// ========================================

function fecharDetalhesVerificacao() {

    const modal =
        document.getElementById("verificationModal");

    if (modal) {
        modal.classList.remove("open");
    }

}


// ========================================
// FORMATAR DATA COMPLETA
// ========================================

function formatarDataCompleta(dataString) {

    if (!dataString) {
        return "Não informada";
    }

    const data = new Date(dataString);

    if (Number.isNaN(data.getTime())) {
        return "Data inválida";
    }

    return data.toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short"
    });

}


// ========================================
// FECHAR MODAL AO CLICAR FORA
// ========================================

const verificationModal =
    document.getElementById("verificationModal");

if (verificationModal) {

    verificationModal.addEventListener("click", function(event) {

        if (event.target === verificationModal) {
            fecharDetalhesVerificacao();
        }

    });

}


// ========================================
// FECHAR MODAL COM ESC
// ========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        fecharDetalhesVerificacao();
    }

});



// ========================================
// FORMATAR TEMPO
// ========================================

function formatarTempo(dataString) {

    if (!dataString) {

        return "--";

    }


    const data =
        new Date(dataString);


    if (Number.isNaN(data.getTime())) {

        return "--";

    }


    const agora =
        new Date();


    const diferenca =
        Math.floor(
            (agora - data) / 1000
        );


    if (diferenca < 60) {

        return "Agora";

    }


    const minutos =
        Math.floor(
            diferenca / 60
        );


    if (minutos < 60) {

        return minutos === 1
            ? "1 min atrás"
            : `${minutos} mins atrás`;

    }


    const horas =
        Math.floor(
            minutos / 60
        );


    if (horas < 24) {

        return horas === 1
            ? "1 hora atrás"
            : `${horas} horas atrás`;

    }


    const dias =
        Math.floor(
            horas / 24
        );


    return dias === 1
        ? "1 dia atrás"
        : `${dias} dias atrás`;

}



// ========================================
// PROTEÇÃO CONTRA HTML INJETADO
// ========================================

function escapeHtml(valor) {

    const div =
        document.createElement("div");


    div.textContent =
        valor ?? "";


    return div.innerHTML;

}



// ========================================
// LOGOUT DO PROFESSOR
// ========================================

async function logoutProfessor() {

    try {

        await fetch(
            "/api/logout",
            {
                method: "POST"
            }
        );

    } catch (erro) {

        console.error(
            "Erro ao sair:",
            erro
        );

    }


    window.location.href = "/";

}


// ========================================
// RESUMO DO DASHBOARD INICIAL
// ========================================


function renderizarResumoDashboard() {

    const problemasContainer =
        document.getElementById("dashboardProblemasContainer");

    const comentariosContainer =
        document.getElementById("dashboardComentariosContainer");

    const verificacoesContainer =
        document.getElementById("dashboardVerificacoesContainer");

    const problemas = Array.isArray(dadosHub.problemas)
        ? dadosHub.problemas : [];

    const comentarios = Array.isArray(dadosHub.comentarios)
        ? dadosHub.comentarios : [];

    const verificacoes = Array.isArray(dadosHub.verificacoes)
        ? dadosHub.verificacoes : [];


    // PROBLEMAS RECENTES

    if (problemasContainer) {

        problemasContainer.innerHTML = "";

        const recentes = problemas.slice(0, 4);

        if (!recentes.length) {
            problemasContainer.innerHTML =
                '<div class="panel-empty">Nenhum problema encontrado.</div>';
        }

        recentes.forEach(function(registro) {

            (registro.problemas || []).forEach(function(problema) {

                const item = document.createElement("div");

                item.className = "problem-item";

                item.innerHTML = `
                    <span class="problem-pc">
                        ${escapeHtml(registro.computador || "--")}
                    </span>
                    <span class="problem-description">
                        ${escapeHtml(problema)}
                    </span>
                `;

                problemasContainer.appendChild(item);

            });

        });

    }


    // COMENTÁRIOS RECENTES

    if (comentariosContainer) {

        comentariosContainer.innerHTML = "";

        const recentes = comentarios.slice(0, 3);

        if (!recentes.length) {
            comentariosContainer.innerHTML =
                '<div class="panel-empty">Nenhum comentário registrado.</div>';
        }

        recentes.forEach(function(comentario) {

            const item = document.createElement("div");

            item.className = "comment-item";

            item.innerHTML = `
                <div class="comment-header">
                    ${escapeHtml(comentario.computador || "--")}
                    / ${escapeHtml(comentario.aluno || "Aluno")}
                </div>
                <div class="comment-text">
                    ${escapeHtml(comentario.observacoes || "")}
                </div>
            `;

            comentariosContainer.appendChild(item);

        });

    }


    // ÚLTIMAS VERIFICAÇÕES

    if (verificacoesContainer) {

        verificacoesContainer.innerHTML = "";

        const recentes = [...verificacoes]
            .sort(function(a, b) {
                return new Date(b.data || 0) - new Date(a.data || 0);
            })
            .slice(0, 3);

        if (!recentes.length) {
            verificacoesContainer.innerHTML =
                '<div class="panel-empty">Nenhuma verificação registrada.</div>';
        }

        recentes.forEach(function(verificacao) {

            const item = document.createElement("div");

            item.className = "verification-item";

            const status = verificacao.tem_problema
                ? "Problema identificado"
                : "Sem problemas registrados";

            item.innerHTML = `
                <div class="verification-pc">
                    ${escapeHtml(verificacao.computador || "--")}
                </div>
                <div class="verification-status">
                    ${escapeHtml(verificacao.aluno || "Aluno")}
                    • ${escapeHtml(verificacao.serie || "--")}
                </div>
                <div class="verification-status">
                    ${status}
                </div>
                <div class="verification-date">
                    ${escapeHtml(formatarDataCompleta(verificacao.data))}
                </div>
            `;

            item.addEventListener("click", function() {
                abrirDetalhesVerificacao(verificacao);
            });

            verificacoesContainer.appendChild(item);

        });

    }

}


// ========================================
// PERFIL DO PROFESSOR
// ========================================

const teacherCard = document.getElementById("teacherCard");

const teacherProfilePanel = document.getElementById(
    "teacherProfilePanel"
);

const closeTeacherProfile = document.getElementById(
    "closeTeacherProfile"
);

if (teacherCard && teacherProfilePanel) {

    teacherCard.addEventListener("click", function() {

        const aberto = teacherProfilePanel.classList.toggle("active");

        teacherCard.classList.toggle("active", aberto);

    });

}

if (closeTeacherProfile && teacherProfilePanel) {

    closeTeacherProfile.addEventListener("click", function() {

        teacherProfilePanel.classList.remove("active");

        teacherCard?.classList.remove("active");

    });

}

// Fechar o perfil ao clicar fora dele.

document.addEventListener("click", function(event) {

    if (
        teacherProfilePanel &&
        teacherCard &&
        !teacherProfilePanel.contains(event.target) &&
        !teacherCard.contains(event.target)
    ) {

        teacherProfilePanel.classList.remove("active");

        teacherCard.classList.remove("active");

    }

});

// Mostrar e ocultar senhas
document.querySelectorAll("[data-toggle-password]").forEach(botao => {

    botao.addEventListener("click", () => {

        const inputId = botao.dataset.togglePassword;
        const campo = document.getElementById(inputId);

        if (!campo) return;

        if (campo.type === "password") {
            campo.type = "text";
            botao.textContent = "◎";
            botao.setAttribute("aria-label", "Ocultar senha");
        } else {
            campo.type = "password";
            botao.textContent = "👁";
            botao.setAttribute("aria-label", "Mostrar senha");
        }

    });

});

// Exibir mensagem salva após um redirecionamento
function verificarMensagemPendente() {

    const mensagemSalva = sessionStorage.getItem("mensagemCheckTech");

    if (!mensagemSalva) return;

    sessionStorage.removeItem("mensagemCheckTech");

    try {

        const mensagem = JSON.parse(mensagemSalva);

        mostrarMensagem(mensagem.texto, mensagem.tipo);

    } catch (erro) {

        console.error("Erro ao exibir mensagem:", erro);

    }

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        verificarMensagemPendente
    );

} else {

    verificarMensagemPendente();

}