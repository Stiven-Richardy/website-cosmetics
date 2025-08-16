
import React from 'react';
import styled from 'styled-components';

const AboutSection = styled.section`
  padding: 4rem 2rem;
  background-color: #ffffff;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 2rem 1rem;
  }
`;

const AboutContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 3rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

const ProfileImage = styled.div`
  width: 300px;
  height: 300px;
  min-width: 300px;
  border-radius: 50%;
  background-color: #ddd;

  /* Para usar a foto, descomente abaixo e ajuste o caminho */
  /*
  background-image: url('caminho/para/sua/foto.jpg');
  background-size: cover;
  background-position: center;
  */

  // Apenas para visualização do placeholder
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  color: #888;
  text-align: center;

  @media (max-width: 768px) {
    width: 200px;
    height: 200px;
    min-width: 200px;
  }

  @media (max-width: 480px) {
    width: 150px;
    height: 150px;
    min-width: 150px;
  }
`;

const TextContainer = styled.div`
  flex: 1;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  color: #333;

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const AboutText = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  color: #666;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const About = () => {
  return (
    <AboutSection>
      <AboutContainer>
        <ProfileImage>Sua foto profissional aqui</ProfileImage>
        <TextContainer>
          <SectionTitle>Sobre Mim</SectionTitle>
          <AboutText>
            Olá! Meu nome é Magda e sou completamente apaixonada pelo universo da beleza. Desde 2010, dedico meu tempo a estudar e selecionar os melhores produtos para que você tenha acesso a cosméticos de alta qualidade que realmente funcionam.
          </AboutText>
          <AboutText>
            Minha missão é mais do que apenas vender, é oferecer uma consultoria personalizada, ajudando você a encontrar os produtos ideais para sua pele e seu estilo. Conte comigo para realçar ainda mais a sua beleza!
          </AboutText>
        </TextContainer>
      </AboutContainer>
    </AboutSection>
  );
};

export default About;
