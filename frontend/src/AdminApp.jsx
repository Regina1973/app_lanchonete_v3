import { useState } from "react";
import "./styles.css";

const sections = [
  { id: "dashboard", label: "Visão geral", icon: "▦" },
  { id: "produtos", label: "Produtos", icon: "◇" },
  { id: "pedidos", label: "Pedidos", icon: "☷" },
  { id: "clientes", label: "Clientes", icon: "♙" },
];

const sectionContent = {
  produtos: {
    eyebrow: "CARDÁPIO",
    title: "Produtos",
    description: "Acompanhe os produtos do seu cardápio em um só lugar.",
    emptyTitle: "Nenhum produto para exibir",
    emptyDescription: "Os produtos aparecerão aqui quando o painel estiver conectado.",
    columns: ["Produto", "Categoria", "Preço", "Disponibilidade"],
  },
  pedidos: {
    eyebrow: "ATENDIMENTO",
    title: "Pedidos",
    description: "Acompanhe os pedidos recebidos pela lanchonete.",
    emptyTitle: "Nenhum pedido para exibir",
    emptyDescription: "Os pedidos aparecerão aqui quando o painel estiver conectado.",
    columns: ["Pedido", "Cliente", "Data", "Total", "Status"],
  },
  clientes: {
    eyebrow: "RELACIONAMENTO",
    title: "Clientes",
    description: "Consulte os clientes da sua lanchonete.",
    emptyTitle: "Nenhum cliente para exibir",
    emptyDescription: "Os clientes aparecerão aqui quando o painel estiver conectado.",
    columns: ["Cliente", "Contato", "Cadastro"],
  },
};

function PageHeader({ eyebrow, title, description }) {
  return (
    <header className="page-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
    </header>
  );
}

function Dashboard({ onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="PAINEL ADMINISTRATIVO"
        title="Visão geral"
        description="Tudo o que importa para acompanhar sua lanchonete."
      />
      <div className="notice" role="status">
        <span className="notice-dot" aria-hidden="true" />
        <div>
          <strong>Interface em construção</strong>
          <p>Este painel ainda não está conectado. Nenhum dado real é exibido ou salvo.</p>
        </div>
      </div>
      <div className="section-heading">
        <div>
          <h2>Resumo do negócio</h2>
          <p>Seus indicadores em um só lugar.</p>
        </div>
      </div>
      <div className="metrics">
        {[
          ["Pedidos", "Total de pedidos"],
          ["Produtos", "Itens no cardápio"],
          ["Clientes", "Clientes cadastrados"],
        ].map(([label, caption]) => (
          <article className="metric" key={label}>
            <span className="metric-icon" aria-hidden="true">✳</span>
            <p>{label}</p>
            <strong aria-label="Dados indisponíveis">—</strong>
            <span>{caption}</span>
          </article>
        ))}
      </div>
      <div className="section-heading">
        <div>
          <h2>Acesso rápido</h2>
          <p>Explore as áreas do seu painel.</p>
        </div>
      </div>
      <div className="quick-links">
        {sections.slice(1).map((section) => (
          <button key={section.id} onClick={() => onNavigate(section.id)}>
            <span className="quick-icon" aria-hidden="true">{section.icon}</span>
            <span><strong>{section.label}</strong><small>Ver seção</small></span>
            <span className="arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </>
  );
}

function CollectionPage({ section }) {
  const content = sectionContent[section];
  return (
    <>
      <PageHeader {...content} />
      <div className="notice" role="status">
        <span className="notice-dot" aria-hidden="true" />
        <div>
          <strong>Sem conexão com dados</strong>
          <p>Esta é uma versão visual. A integração e o gerenciamento ainda não estão disponíveis.</p>
        </div>
      </div>
      <section className="table-card" aria-labelledby="list-title">
        <div className="table-heading">
          <div>
            <h2 id="list-title">Lista de {content.title.toLowerCase()}</h2>
            <p>As informações desta seção aparecerão aqui.</p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>{content.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={content.columns.length}>
                  <div className="empty-state">
                    <span className="empty-icon" aria-hidden="true">◇</span>
                    <h3>{content.emptyTitle}</h3>
                    <p>{content.emptyDescription}</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default function AdminApp() {
  const [activeSection, setActiveSection] = useState("dashboard");
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">LC</div>
          <div><strong>Lanchonete</strong><span>Carioca</span></div>
        </div>
        <p className="nav-label">MENU PRINCIPAL</p>
        <nav aria-label="Navegação principal">
          {sections.map((section) => (
            <button
              key={section.id}
              className={activeSection === section.id ? "nav-item active" : "nav-item"}
              aria-current={activeSection === section.id ? "page" : undefined}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="nav-icon" aria-hidden="true">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="avatar" aria-hidden="true">A</span>
          <div><strong>Administração</strong><span>Painel interno</span></div>
        </div>
      </aside>
      <main className="main-content" id="conteudo">
        <div className="topbar"><span>ESPAÇO ADMINISTRATIVO</span><span className="preview-badge">Prévia visual</span></div>
        <div className="content">
          {activeSection === "dashboard"
            ? <Dashboard onNavigate={setActiveSection} />
            : <CollectionPage section={activeSection} />}
          <footer className="page-footer">Lanchonete Carioca <span>·</span> Painel administrativo</footer>
        </div>
      </main>
    </div>
  );
}
