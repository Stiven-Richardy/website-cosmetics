import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Products from './sections/Products';
import Brands from './sections/Brands';
import Footer from './sections/Footer';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif; // Sugestão de uma fonte clean, precisa ser importada
  }

  body {
    background-color: #f4f4f5; // Um cinza bem claro para o fundo
    color: #333;
  }

  html {
    scroll-behavior: smooth; // Habilita a rolagem suave para os links âncora
  }
`;

const MainContainer = styled.main`
  padding-left: 2rem;
  padding-right: 2rem;
  padding-top: 60px; // Espaço para o header fixo (altura padrão)

  @media (max-width: 768px) {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    padding-top: 55px; // Ajuste para o header em telas menores
  }

  @media (max-width: 480px) {
    padding-left: 1rem;
    padding-right: 1rem;
    padding-top: 100px; // Ajuste para o header em telas muito pequenas (quando ele empilha)
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <Hero />
      <MainContainer>
        <About />
        <Products />
        <Brands />
        <Footer />
      </MainContainer>
    </>
  );
}

export default App;