
import React from 'react';
import styled from 'styled-components';
import { FaWhatsapp } from 'react-icons/fa';

// --- Styled Components ---

const FooterContainer = styled.footer`
  background-color: #333;
  color: #f4f4f4;
  padding: 3rem 2rem;
  text-align: center;
  font-size: 0.9rem;

  @media (max-width: 768px) {
    padding: 2.5rem 1.5rem;
    font-size: 0.85rem;
  }

  @media (max-width: 480px) {
    padding: 2rem 1rem;
    font-size: 0.8rem;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
`;

const RevendedoraName = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffffff;
`;

const WhatsAppButton = styled.a`
  background-color: #25D366;
  color: #ffffff;
  padding: 0.8rem 1.5rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: bold;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1DA851;
  }

  @media (max-width: 480px) {
    padding: 0.7rem 1.2rem;
    font-size: 1rem;
  }
`;

const Copyright = styled.p`
  margin-top: 2rem;
  font-size: 0.8rem;
  color: #aaa;

  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

// --- Componente React ---

const Footer = () => {
  const whatsappNumber = '+5513997017646';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de mais informações.')}`;

  return (
    <FooterContainer id="contato">
      <FooterContent>
        <RevendedoraName>Magda Rodrigues</RevendedoraName>
        <WhatsAppButton href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp />
          <span>Entrar em contato</span>
        </WhatsAppButton>
      </FooterContent>
      <Copyright>&copy; {new Date().getFullYear()} Stiven Richardy. Todos os direitos reservados.</Copyright>
    </FooterContainer>
  );
};

export default Footer;
