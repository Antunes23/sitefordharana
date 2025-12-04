'use client';

import React, { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import './page.css';

// --- DADOS DO CONTEÚDO ---
const contentData = {
  painel: {
    title: "Suas plantações, do seu jeito",
    paragraphs: [
      "O Painel de Controle centraliza a gestão da sua fazenda. Visualize os indicadores de NPK, umidade, pH e temperatura organizados individualmente por cada talhão e cultura, garantindo um monitoramento preciso e sem complicações."
    ],
    videoLabel: "Vídeo do Painel de Controle",
    videoSrc: "/Painel de Controle.mp4",
    start: 2, end: 19
  },
  plantacoes: {
    title: "Gerencie suas plantações",
    paragraphs: [
      "Tenha o controle total de cada hectare. Cadastre seus talhões com informações detalhadas: nome, cultura, variedade, estágio, datas de plantio e colheita. O sistema gera automaticamente cards visuais que integram esses dados ao monitoramento dos sensores."
    ],
    videoLabel: "Vídeo das Plantações",
    videoSrc: "/Talhão.mp4",
    start: 2, end: 64
  },
  tarefas: {
    title: "Organize seu dia a dia",
    paragraphs: [
      "Mantenha o controle total das suas obrigações. Adicione tarefas com nome, prazo de entrega e descrição detalhada para garantir que nenhuma data importante seja perdida. Você tem a flexibilidade de associar a tarefa a um talhão específico ou criar atividades gerais. O sistema organiza tudo em uma lista prática gerenciada por você."
    ],
    videoLabel: "Vídeo de Tarefas",
    videoSrc: "/Tarefas Pendentes.mp4",
    start: 6, end: 200
  },
  atividades: {
    title: "O que aconteceu recentemente",
    paragraphs: [
      "Acompanhe o histórico completo de ações na sua fazenda. O registro de atividades permite que você veja quem fez o quê e quando, garantindo transparência e rastreabilidade em todas as operações."
    ],
    videoLabel: "Vídeo de Atividades",
    videoSrc: "", // Sem vídeo definido
    start: 0, end: 0
  },
  clima: {
    title: "Previsão Climática Integrada",
    paragraphs: [
      "Tenha uma estação meteorológica digital na sua tela. Pesquise qualquer cidade e acesse a previsão estendida para 7 dias, com detalhamento hora a hora. O painel entrega dados completos: sensação térmica, visibilidade, umidade, velocidade do vento e pressão atmosférica, além de probabilidade de chuva e horários do nascer e pôr do sol."
    ],
    videoLabel: "Vídeo da Previsão Climática",
    videoSrc: "/Previsão do tempo.mp4",
    start: 2, end: 40
  }
};

type TabType = 'painel' | 'plantacoes' | 'tarefas' | 'atividades' | 'clima';

export default function SementIAPage() {
  const [activeTab, setActiveTab] = useState<TabType>('painel');
  const currentContent = contentData[activeTab];

  // --- FUNÇÕES DE VÍDEO ---
  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (currentContent.start > 0) video.currentTime = currentContent.start;
    video.play().catch(() => {});
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (currentContent.end > 0 && video.currentTime >= currentContent.end) {
      video.currentTime = currentContent.start;
      video.play();
    }
  };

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
              <li><Link href="/sobre">Sobre a empresa</Link></li>
              <li><Link href="/sensores">Sensores</Link></li>
              <li><Link href="/aplicativo" className="active">Nosso Aplicativo</Link></li>
            </ul>
          </nav>

          <div className="hero-content">
            <h1>NOSSO APLICATIVO</h1>
            <h3>Conheça abaixo todas as funcionalidades do nosso sistema e descubra como ele transforma a gestão da sua lavoura</h3>
          </div>

        </div>
      </header>

      {/* === CONTEÚDO PRINCIPAL === */}
      <main className="main-content-green">
        <div className="container-center">
          
          <section className="dashboard-nav-container">
            <div className="dashboard-nav">
              <button className={`dash-btn ${activeTab === 'painel' ? 'active' : ''}`} onClick={() => setActiveTab('painel')}>Painel de controle</button>
              <button className={`dash-btn ${activeTab === 'plantacoes' ? 'active' : ''}`} onClick={() => setActiveTab('plantacoes')}>Minhas plantações</button>
              <button className={`dash-btn ${activeTab === 'tarefas' ? 'active' : ''}`} onClick={() => setActiveTab('tarefas')}>Tarefas pendentes</button>
              <button className={`dash-btn ${activeTab === 'clima' ? 'active' : ''}`} onClick={() => setActiveTab('clima')}>Previsão climática</button>
            </div>
          </section>

          <section className="content-grid">
            
            <div className="text-column">
              <h2 className="tab-title">{currentContent.title}</h2>
              {currentContent.paragraphs.map((text, index) => (
                <p key={index} className="description-text">{text}</p>
              ))}
            </div>

            <div className="video-column">
              {currentContent.videoSrc ? (
                 <video 
                   key={activeTab}
                   className="video-player" 
                   autoPlay 
                   muted 
                   playsInline
                   loop={false}
                   onLoadedMetadata={handleLoadedMetadata}
                   onTimeUpdate={handleTimeUpdate}
                 >
                   <source src={currentContent.videoSrc} type="video/mp4" />
                   Seu navegador não suporta vídeos HTML5.
                 </video>
              ) : (
                <div className="video-placeholder">
                  <span>{currentContent.videoLabel} (Vídeo em breve)</span>
                </div>
              )}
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