import Image from "next/image";
import Link from "next/link"; 
import "../sobre/page.css";

export default function Sobre() { 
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
              <li><Link href="/">Início</Link></li>
              <li><Link href="/sobre" className="active">Sobre a empresa</Link></li>
              <li><Link href="/sensores">Sensores</Link></li>
              <li><Link href="/aplicativo">Nosso Aplicativo</Link></li>
            </ul>
          </nav>

          <div className="hero-content">
            <h1>SOBRE A EMPRESA</h1>
          </div>

        </div>
      </header>

      {/* === CONTEÚDO PRINCIPAL === */}
      <main className="main-content-green">
        <div className="container-center">

          <section className="intro-box">
            <p>
              Plataforma intuitiva que facilita a vida do agricultor, oferecendo
              recursos tecnológicos para controlar todo o ciclo produtivo, do
              plantio à colheita.
            </p>
          </section>

          <section className="team-section">
            <h2 className="section-title">NOSSO TIME</h2>
            
            <div className="team-grid">
              
              <div className="member-card">
                <div className="img-wrapper">
                  <Image src="/pessoa1.png" alt="Pessoa 1" width={150} height={150} className="profile-pic" />
                </div>
                <p className="member-desc">
                  Responsável pela documentação criativa do projeto, trazendo
                  inovação, organização e uma visão ampla para a formulação da
                  estratégia e diferenciação.
                </p>
              </div>

              <div className="member-card">
                <div className="img-wrapper">
                  <Image src="/pessoa2.png" alt="Pessoa 2" width={150} height={150} className="profile-pic" />
                </div>
                <p className="member-desc">
                  Responsável pelo desenvolvimento criativo do projeto, com uma
                  solução prática e funcional que atenda às necessidades do agricultor
                  de forma eficaz.
                </p>
              </div>

              <div className="member-card">
                <div className="img-wrapper">
                  <Image src="/pessoa3.png" alt="Pessoa 3" width={150} height={150} className="profile-pic" />
                </div>
                <p className="member-desc">
                  Com visão analítica e foco nas soluções práticas, contribui para o
                  desenvolvimento técnico e estruturado do projeto, sempre buscando os
                  melhores resultados.
                </p>
              </div>

              <div className="member-card">
                <div className="img-wrapper">
                  <Image src="/pessoa4.png" alt="Pessoa 4" width={150} height={150} className="profile-pic" />
                </div>
                <p className="member-desc">
                  Cuida da comunicação e da identidade do grupo, trazendo organização
                  e profissionalismo na forma de apresentar nossas ideias e conquistas.
                </p>
              </div>

            </div>
          </section>

          <section className="history-section">
            <h2 className="section-title">NOSSA HISTÓRIA</h2>
            <div className="history-text">
              <p>
                A Deltacode nasceu em 2025, por um grupo de estudantes do SENAI com um
                forte desejo de inovação, na qual o nosso objetivo é inovar e trazer
                facilidade e praticidade aos seus usuários com os produtos, juntos de
                recursos como sensores, IoT e aplicações móveis.
              </p>
              <p>
                Juntos, criamos a Sement-IA, uma plataforma voltada ao monitoramento
                de plantações, pois o nosso valor sempre será priorizar a praticidade
                e reduzir tempo com coisas supérfluas.
              </p>
            </div>
          </section>

        </div>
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