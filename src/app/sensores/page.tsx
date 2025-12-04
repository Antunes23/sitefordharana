import Image from 'next/image';
import Link from 'next/link'; 
import "./page.css"; 

export default function Sensores() {
  return (
    <div className="page-wrapper">
      
      {/* SEÇÃO 1: HERO (Topo com Imagem e Menu) */}
      <header className="hero-section">
        <div className="hero-overlay">
          
          <nav className="navbar">
            <div className="logo-container">
              {/* Aumentei o tamanho da logo aqui */}
              <Image 
                src="/logo.png" 
                alt="SementIA Logo" 
                width={120} 
                height={100} 
                className="logo-img" 
                style={{ objectFit: 'contain' }}
              />
             
            </div>
            
            <ul className="nav-links">
              <li><Link href="/">Início</Link></li>
              <li><Link href="/sobre">Sobre a empresa</Link></li>
              <li><Link href="/sensores" className="active">Sensores</Link></li>
              <li><Link href="/aplicativo">Nosso Aplicativo</Link></li>
            </ul>
          </nav>

          <div className="hero-content">
            <h1>SENSORES</h1>
            <p className="intro-text">
              Nosso software é alimentado continuamente por quatro sensores de alta precisão: pH, NPK, Temperatura e Umidade. Graças à integração IoT, esses dados são captados no campo e transmitidos instantaneamente para o sistema, garantindo que a base de informações da sua lavoura seja sempre real e atualizada.
            </p>
          </div>

        </div>
      </header>

      {/* SEÇÃO 2: CONTEÚDO PRINCIPAL (Fundo Verde Claro) */}
      <main className="main-content-green">
        <section className="container-center">
          
          <h2 className="section-title">NOSSOS SENSORES</h2>
          
          <div className="cards-grid">
            <article className="card">
              <h3>PH do Solo</h3>
              <p>O sensor de pH mede o nível de acidez ou alcalinidade do solo, uma informação fundamental para o desenvolvimento saudável das plantas. Cada cultura possui um pH ideal, e manter o solo nesse equilíbrio garante melhor absorção de nutrientes.</p>
            </article>

            <article className="card">
              <h3>NPK</h3>
              <p>O sensor de NPK é um equipamento utilizado para medir diretamente no solo os níveis de Nitrogênio (N), Fósforo (P) e Potássio (K) – três nutrientes essenciais para o crescimento saudável das plantas.</p>
            </article>

            <article className="card">
              <h3>Temperatura</h3>
              <p>O sensor de temperatura é responsável por medir a variação térmica do ambiente ou do solo onde a plantação está localizada. A temperatura influencia diretamente o crescimento, a germinação e o desenvolvimento das culturas.</p>
            </article>

            <article className="card">
              <h3>Umidade</h3>
              <p>O sensor de umidade do solo mede a quantidade de água presente na terra, ajudando o agricultor a entender se as plantas estão recebendo a irrigação adequada. Esse monitoramento é fundamental para evitar tanto a falta quanto o excesso de água.</p>
            </article>
          </div>

        </section>
      </main>

      {/* RODAPÉ */}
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