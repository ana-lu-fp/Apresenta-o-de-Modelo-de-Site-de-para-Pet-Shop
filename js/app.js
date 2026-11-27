
const WHATSAPP_PETSHOP = "5541988881234";

const SERVICOS = [
    {
        id: 1,
        titulo: "Banho Completo",
        categoria: "Banho e Tosa",
        modalidade: "Cães & Gatos",
        duracao: "Aprox. 45 min",
        imagem: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=700&q=85",
        descricao: "Banho com água aquecida, shampoo hipoalergênico específico para o tipo de pelo, limpeza de ouvidos e corte de unhas."
    },
    {
        id: 2,
        titulo: "Banho e Tosa Completa",
        categoria: "Banho e Tosa",
        modalidade: "Estética Raça/Tesoura",
        duracao: "Aprox. 1h 30 min",
        imagem: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=700&q=85",
        descricao: "Tosa na tesoura ou máquina conforme padrão da raça ou preferência do tutor, incluindo banho completo e perfume duradouro."
    },
    {
        id: 3,
        titulo: "Hidratação & Spa de Pelos",
        categoria: "Estética",
        modalidade: "Tratamento VIP",
        duracao: "Sessão de 50 min",
        imagem: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=85",
        descricao: "Máscara nutritiva reconstrutora para pelos danificados, devolvendo o brilho intenso, maciez e desembaraço natural."
    },
    {
        id: 4,
        titulo: "Consulta Veterinária Preventiva",
        categoria: "Saúde",
        modalidade: "Clínica Geral",
        duracao: "Avaliação Completa",
        imagem: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=85",
        descricao: "Check-up de saúde geral, orientação nutricional, aplicação de vacinas e vermifugação com médicos veterinários dedicados."
    },
    {
        id: 5,
        titulo: "Pacote Higiênico Mensal",
        categoria: "Banho e Tosa",
        modalidade: "Assinatura 4 Banhos",
        duracao: "Frequência Semanal",
        imagem: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=700&q=85",
        descricao: "Plano mensal com 4 banhos completos, tosa higiênica quinzenal e prioridade na agenda de horários do petshop."
    },
    {
        id: 6,
        titulo: "Tosa Terapêutica",
        categoria: "Estética",
        modalidade: "Foco Dermatológico",
        duracao: "Sessão Especializada",
        imagem: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=700&q=85",
        descricao: "Tosa higiênica e tosa baixa recomendada para tratamento de dermatites, controle de parasitas ou dias de calor intenso."
    }
];

let mostrandoTodos = false;
let categoriaAtual = "Todos";

function renderServicos() {
    const grid = document.getElementById("proceduresGrid");
    if (!grid) return;

    let lista = SERVICOS;
    if (mostrandoTodos && categoriaAtual !== "Todos") {
        lista = SERVICOS.filter(s => s.categoria === categoriaAtual);
    } else if (!mostrandoTodos) {
        lista = SERVICOS.slice(0, 3);
    }

    grid.innerHTML = lista.map(serv => `
        <article class="proc-card">
            <div class="proc-img-box">
                <img src="${serv.imagem}" alt="${serv.titulo}">
                <span class="proc-modality">${serv.modalidade}</span>
            </div>
            <div class="proc-body">
                <div>
                    <h3>${serv.titulo}</h3>
                    <p>${serv.descricao}</p>
                </div>
                <div>
                    <div class="proc-meta">
                        <span><i data-lucide="clock" style="width:14px; height:14px; vertical-align:-2px;"></i> ${serv.duracao}</span>
                        <span>${serv.categoria}</span>
                    </div>
                    <button class="btn-schedule-card interactive-btn" onclick="selecionarServico('${serv.titulo}')">
                        <i data-lucide="calendar-plus" style="width:17px; height:17px;"></i>
                        <span>Agendar este serviço</span>
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    if (window.lucide) window.lucide.createIcons();
    bindTouchFeedback();
}

function verTodosServicos(forcarAbrir = false) {
    const filterBar = document.getElementById("filterBar");
    const btnText = document.getElementById("btnVerTodosText");
    const secaoServ = document.getElementById("servicos");

    if (forcarAbrir) {
        mostrandoTodos = true;
    } else {
        mostrandoTodos = !mostrandoTodos;
    }

    if (mostrandoTodos) {
        if (filterBar) filterBar.style.display = "flex";
        if (btnText) btnText.innerText = "Mostrar destaques (3)";
    } else {
        categoriaAtual = "Todos";
        if (filterBar) filterBar.style.display = "none";
        if (btnText) btnText.innerText = `Ver todos (${SERVICOS.length})`;
    }

    renderServicos();

    if (forcarAbrir && secaoServ) {
        secaoServ.scrollIntoView({ behavior: "smooth" });
    }
}

function filtrarServicos(categoria, btnEl) {
    categoriaAtual = categoria;
    document.querySelectorAll(".filter-pill").forEach(btn => btn.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    renderServicos();
}

function selecionarServico(nomeServico) {
    const select = document.getElementById("pacProcedimento");
    if (select) {
        select.value = nomeServico;
    }
    navegarPara("agendamento");
}

function navegarPara(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        atualizarAbaAtiva(sectionId);
    }
}

function atualizarAbaAtiva(sectionId) {
    document.querySelectorAll("#desktopNav a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("data-target") === sectionId);
    });
}

function toggleMobileMenu() {
    const drawer = document.getElementById("mobileNavDrawer");
    if (drawer) drawer.classList.toggle("open");
}

function enviarAgendamentoWhatsApp(event) {
    event.preventDefault();
    const nome = document.getElementById("pacNome").value.trim();
    const servico = document.getElementById("pacProcedimento").value;
    const porte = document.getElementById("pacPorte").value;
    const turno = document.getElementById("pacTurno").value.trim();

    const mensagem = `Olá, *PetShop Amigo Fiel*! Gostaria de agendar um atendimento:\n\n` +
        `*Tutor/Pet:* ${nome}\n` +
        `*Serviço:* ${servico}\n` +
        `*Porte:* ${porte}\n` +
        `*Dia/Período:* ${turno}`;

    const url = `https://wa.me/${WHATSAPP_PETSHOP}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}

/* CARROSSEL DO ESPAÇO */
let currentClinicSlide = 0;

function initCarouselDots() {
    const track = document.getElementById("clinicTrack");
    const dotsContainer = document.getElementById("carouselDots");
    if (!track || !dotsContainer) return;

    const total = track.children.length;
    dotsContainer.innerHTML = Array.from({ length: total }).map((_, idx) => `
        <button class="dot ${idx === 0 ? 'active' : ''}" onclick="goToClinicSlide(${idx})" aria-label="Slide ${idx + 1}"></button>
    `).join("");
}

function updateCarouselUI() {
    const track = document.getElementById("clinicTrack");
    const dots = document.querySelectorAll("#carouselDots .dot");
    if (!track) return;

    track.style.transform = `translateX(-${currentClinicSlide * 100}%)`;
    dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentClinicSlide);
    });
}

function moveClinicSlide(step) {
    const track = document.getElementById("clinicTrack");
    if (!track) return;
    const total = track.children.length;
    currentClinicSlide = (currentClinicSlide + step + total) % total;
    updateCarouselUI();
}

function goToClinicSlide(index) {
    currentClinicSlide = index;
    updateCarouselUI();
}

/* FEEDBACK TÁTIL */
function bindTouchFeedback() {
    document.querySelectorAll(".interactive-btn").forEach(btn => {
        if (btn.dataset.touchBound) return;
        btn.dataset.touchBound = "true";
        btn.addEventListener("touchstart", () => btn.classList.add("is-touched"), { passive: true });
        btn.addEventListener("touchend", () => setTimeout(() => btn.classList.remove("is-touched"), 180), { passive: true });
    });
}

function initScrollSpy() {
    const sections = ["inicio", "sobre", "servicos", "espaco", "depoimentos", "agendamento"];
    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY + 140;
        for (const id of sections) {
            const sec = document.getElementById(id);
            if (sec && scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                atualizarAbaAtiva(id);
                break;
            }
        }
    }, { passive: true });
}

function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
    renderServicos();
    initCarouselDots();
    initScrollReveal();
    initScrollSpy();
    bindTouchFeedback();
    if (window.lucide) window.lucide.createIcons();
    setInterval(() => moveClinicSlide(1), 6000);
});
