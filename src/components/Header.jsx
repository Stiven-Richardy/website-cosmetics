
import React, { useState } from 'react';
import styled from 'styled-components';
import logoImage from '../assets/logoWeb.png';

// --- Styled Components ---

// O container principal do cabeçalho
const HeaderContainer = styled.header`
  position: fixed; // Fixo no topo da página
  top: 0;
  left: 0;
  width: 100%;
  padding: 1rem 2rem; // Espaçamento interno padrão
  background-color: #ffffff; // Fundo branco
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); // Sombra sutil
  display: flex;
  justify-content: space-between; // Alinha os itens (logo e nav) nas extremidades
  align-items: center;
  z-index: 1000; // Garante que o header fique acima de outros conteúdos

  @media (max-width: 768px) {
    padding: 0.8rem 1rem;
  }

  @media (max-width: 480px) {
    flex-direction: row; // Mantém logo e botão na mesma linha
    justify-content: space-between;
    padding: 0.5rem 1rem;
  }
`;

// Estilo para a logo
const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: bold;
  color: #9b013f;
  text-decoration: none;
`;

const LogoImage = styled.img`
  height: 50px;
`;

// Botão Hambúrguer
const HamburgerButton = styled.button`
  display: none; // Esconde por padrão
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: #333;
  z-index: 1001; // Acima do menu

  @media (max-width: 768px) {
    display: block; // Mostra em telas menores
  }
`;

// Container para os links de navegação
const NavLinks = styled.nav`
  display: flex;
  gap: 2rem; // Espaçamento entre os links padrão

  @media (max-width: 768px) {
    flex-direction: column;
    position: absolute;
    top: 100%; // Abaixo do header
    left: 0;
    width: 100%;
    background-color: #ffffff;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 1rem 0;
    display: ${props => (props.$isOpen ? 'flex' : 'none')}; // Controla visibilidade
  }
`;

// Estilo para cada link do menu
const NavLink = styled.a`
  font-size: 1rem;
  color: #555;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  font-weight: bold;

  &:hover {
    color: #d23074; // Um tom de vermelho para o hover, seguindo a paleta
  }

  @media (max-width: 768px) {
    padding: 0.8rem 2rem; // Aumenta a área clicável em telas pequenas
    border-top: 1px solid #eee; // Adiciona uma linha divisória
    &:first-child {
      border-top: none; // Remove a borda do primeiro item
    }
  }
`;


// --- Componente React ---

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <HeaderContainer>
      <Logo href="#inicio">
        <LogoImage src={logoImage} alt="Magda Revendedora Logo" />
        <span>Magda Rodrigues</span>
      </Logo>
      <HamburgerButton onClick={toggleMenu}>
        {isMenuOpen ? '✕' : '☰'}
      </HamburgerButton>
      <NavLinks $isOpen={isMenuOpen}>
        <NavLink href="#inicio" onClick={() => setIsMenuOpen(false)}>Início</NavLink>
        <NavLink href="#produtos" onClick={() => setIsMenuOpen(false)}>Produtos</NavLink>
        <NavLink href="#marcas" onClick={() => setIsMenuOpen(false)}>Marcas</NavLink>
        <NavLink href="#contato" onClick={() => setIsMenuOpen(false)}>Contato</NavLink>
      </NavLinks>
    </HeaderContainer>
  );
};

export default Header;
