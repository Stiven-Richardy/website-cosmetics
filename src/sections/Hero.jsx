
import React from 'react';
import styled from 'styled-components';
import heroPhoto from '../assets/heroPhoto.png';

// --- Styled Components ---

const HeroContainer = styled.section`
  position: relative; // Necessário para o posicionamento absoluto do overlay
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 95vh;
  padding: 4rem 2rem;
  text-align: center;

  // Imagem de fundo
  background-image: url(${heroPhoto});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  // Overlay preto com opacidade
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.7); // Preto com 50% de opacidade
    z-index: 1;
  }

  // Conteúdo acima do overlay
  > * {
    z-index: 2;
    position: relative; // Garante que o conteúdo fique acima do overlay
  }

  @media (max-width: 768px) {
    min-height: 70vh;
    padding: 3rem 1.5rem;
  }

  @media (max-width: 480px) {
    min-height: 60vh;
    padding: 2rem 1rem;
  }
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: bold;
  color: #ffffff; // Cor do texto alterada para branco
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 2.8rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  max-width: 600px;
  margin-bottom: 2rem;
  color: #ffffff; // Cor do texto alterada para branco

  @media (max-width: 768px) {
    font-size: 1.1rem;
    max-width: 90%;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    max-width: 100%;
  }
`;

const CTAButton = styled.a`
  display: inline-block;
  padding: 1rem 2.5rem;
  background-color: #9b013f;
  color: #ffffff; // Cor do texto já era branco, mantido
  font-size: 1.1rem;
  font-weight: bold;
  text-decoration: none;
  border-radius: 50px;
  transition: background-color 0.3s ease, transform 0.3s ease;

  &:hover {
    background-color: #a12b34;
    transform: translateY(-3px);
  }

  @media (max-width: 480px) {
    padding: 0.8rem 2rem;
    font-size: 1rem;
  }
`;

// --- Componente React ---

const Hero = () => {
  return (
    <HeroContainer id="inicio">
      <HeroTitle>Sua Beleza, Nossa Paixão</HeroTitle>
      <HeroSubtitle>
        Descubra uma seleção exclusiva dos melhores cosméticos, escolhidos a dedo para realçar o que há de melhor em você.
      </HeroSubtitle>
      <CTAButton href="#produtos">Ver Produtos</CTAButton>
    </HeroContainer>
  );
};

export default Hero;
