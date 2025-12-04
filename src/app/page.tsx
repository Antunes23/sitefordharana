import Image from "next/image";
import Link from "next/link";
import "./globals.css"; 

export default function Home() {
  return (
    <div className="page-wrapper">
      
      {/* === HERO SECTION === */}
      <header className="hero-section">
        <div className="hero-overlay">
          
          <nav className="navbar">
            <div className="logo-container">
              {/* LOGO AUMENTADA PARA 120px */}
              <Image src="/logo.png" alt="SementIA Logo" width={120} height={100} className="logo-img" style={{objectFit: 'contain'}} />
            </div>
            
            <ul className="nav-links">
              <li><Link href="/" className="active">Início</Link></li>
              <li><Link href="/sobre">Sobre a Empresa</Link></li>
              <li><Link href="/sensores">Sensores</Link></li>
              <li><Link href="/aplicativo">Nosso Aplicativo</Link></li>
            </ul>
          </nav>

          <div className="hero-content">
            <h1>Sement-IA</h1>
            <h3>Plantando ideias, colhendo futuro</h3>
          </div>

        </div>
      </header>

      {/* === CONTEÚDO PRINCIPAL === */}
      <main className="main-content">
        
        <section className="intro-text-section">
          <h2>O QUE É A SEMENT-IA</h2>
          <p>
            A Sement-IA é uma plataforma digital inteligente que auxilia pequenos e médios produtores rurais a planejar, monitorar e gerenciar suas plantações com o apoio de tecnologia avançada e inteligência artificial. Ela promove um cultivo mais eficiente, sustentável e organizado, oferecendo ao agricultor maior controle, previsibilidade e segurança em todo o ciclo produtivo.
          </p>
        </section>

        <section className="feature-section">
          <div className="feature-text">
            <h2>O SITE</h2>
            <p>
              A Sement-IA oferece ao agricultor um acompanhamento completo do plantio, com monitoramento em tempo real, controle de todo o ciclo produtivo, alertas sobre riscos como clima, pragas e falta de água, além de registros automáticos e relatórios simples para decisões rápidas. Acesso remoto de qualquer dispositivo garante mais liberdade, controle e segurança para o produtor.
            </p>
          </div>
          <div className="feature-image">
             <Image src="/computadorr.png" alt="Aplicativo no Computador" width={500} height={300} style={{objectFit: "contain"}} />
          </div>
        </section>

        <section className="values-container">
          
          <div className="value-item">
            <div className="icon-box">
              <Image src="/alvoo.png" alt="Missão" width={100} height={100} />
            </div>
            <div className="text-box">
              <h3>NOSSA MISSÃO</h3>
              <p>Facilitar a vida do agricultor através de uma plataforma intuitiva, oferecendo tecnologias acessíveis para acompanhar todo o ciclo da lavoura, do plantio à colheita.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="icon-box">
              <Image src="/visaoo.png" alt="Visão" width={100} height={100} />
            </div>
            <div className="text-box">
              <h3>NOSSA VISÃO</h3>
              <p>Ajudar agricultores e fazendeiros a alcançarem mais qualidade, produtividade e sustentabilidade, usando dados e inteligência artificial como aliados no campo.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="icon-box">
              <Image src="/plantaa.png" alt="Valores" width={100} height={100} />
            </div>
            <div className="text-box">
              <h3>NOSSOS VALORES</h3>
              <p>Nossos valores são guiados pelo foco no usuário, oferecendo monitoramento inteligente e acessível, sempre com praticidade e simplicidade. Atuamos com transparência e responsabilidade.</p>
            </div>
          </div>

        </section>

        <section className="why-use-section">
          <h2>PORQUE USAR A SEMENT-IA</h2>
          <p>
            A Sement-IA é essencial para o produtor porque reduz custos, aumenta o rendimento das lavouras e ajuda a evitar perdas causadas pelo clima. Ela facilita o trabalho diário, organizando todas as informações agrícolas em um só lugar e moderniza o campo com uma tecnologia simples, acessível e eficiente.
          </p>
        </section>

      </main>

      {/* === RODAPÉ === */}
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-col">
            <p className="footer-head">Entre em contato conosco</p>
            <p>📷 @DeltacodeDev</p>
            <p>📧 sementia.equipe@gmail.com</p>
          </div>

          <div className="footer-col">
            <p className="footer-head">Empresa</p>
            <p><Link href="/sobre">Sobre nós</Link></p>
          </div>
        </div>
        
        <div className="footer-copy">
          <p>Todos os direitos reservados &copy; Sement-IA 2025</p>
        </div>
      </footer>

    </div>
  );
}