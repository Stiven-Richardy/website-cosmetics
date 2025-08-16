
import React from 'react';
import styled from 'styled-components';

// --- Dados Mockados de Marcas ---
const mockBrands = [
  { id: 1, name: 'Marca A', logo: 'https://via.placeholder.com/150x80/FF6347/FFFFFF?text=Marca+A' },
  { id: 2, name: 'Marca B', logo: 'https://via.placeholder.com/150x80/ADD8E6/FFFFFF?text=Marca+B' },
  { id: 3, name: 'Marca C', logo: 'https://via.placeholder.com/150x80/9370DB/FFFFFF?text=Marca+C' },
  { id: 4, name: 'Marca D', logo: 'https://via.placeholder.com/150x80/FFD700/FFFFFF?text=Marca+D' },
  { id: 5, name: 'Marca E', logo: 'https://via.placeholder.com/150x80/000000/FFFFFF?text=Marca+E' },
  { id: 6, name: 'Marca F', logo: 'https://via.placeholder.com/150x80/FFB6C1/FFFFFF?text=Marca+F' },
];

// --- Styled Components ---

const BrandsSection = styled.section`
  padding: 4rem 2rem;
  background-color: #ffffff; // Fundo branco
  text-align: center;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 2rem 1rem;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 3rem;
  color: #333;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
  }
`;

const BrandGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  align-items: center;
  justify-items: center;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 1rem;
  }
`;

const BrandLogoContainer = styled.div`
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
  width: 100%;
  max-width: 200px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  @media (max-width: 768px) {
    height: 80px;
    max-width: 150px;
  }

  @media (max-width: 480px) {
    height: 60px;
    max-width: 120px;
  }
`;

const BrandLogo = styled.img`
  max-width: 100%;
  max-height: 80px;
  object-fit: contain;
`;

// --- Componente React ---

const Brands = () => {
  return (
    <BrandsSection id="marcas"> {/* O id="marcas" é a âncora para o link do menu */}
      <SectionTitle>Marcas que Amamos</SectionTitle>
      <BrandGrid>
        {mockBrands.map(brand => (
          <BrandLogoContainer key={brand.id}>
            <BrandLogo src={brand.logo} alt={brand.name} />
          </BrandLogoContainer>
        ))}
      </BrandGrid>
    </BrandsSection>
  );
};

export default Brands;
