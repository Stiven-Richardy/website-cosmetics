
import React from 'react';
import styled from 'styled-components';

// --- Styled Components ---

const CardContainer = styled.div`
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 1rem;
  text-align: center;
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px; // Altura fixa para as imagens dos cards
  object-fit: cover; // Garante que a imagem cubra a área sem distorcer
  margin-bottom: 1rem;
`;

const ProductInfo = styled.div`
  padding: 0 1rem;
  flex-grow: 1; // Permite que o info ocupe o espaço restante
  display: flex;
  flex-direction: column;
  justify-content: space-between; // Espaça o conteúdo verticalmente
  width: 100%;
`;

const ProductName = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
`;

const ProductBrand = styled.p`
  font-size: 0.9rem;
  color: #777;
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
  color: #d23074;
  margin-bottom: 1rem;
`;

const WhatsAppButton = styled.button`
  background-color: #25D366; // Verde do WhatsApp
  color: #ffffff;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1DA851;
  }
`;

// --- Componente React ---

const ProductCard = ({ product }) => {
  const handleWhatsAppClick = () => {
    const phoneNumber = '+5513997017646'; // <-- SUBSTITUA PELO NÚMERO REAL DA REVENDEDORA (Ex: 5511999999999)
    const message = `Olá! Tenho interesse no produto: ${product.name}.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <CardContainer>
      <ProductImage src={product.image} alt={product.name} />
      <ProductInfo>
        <ProductName>{product.name}</ProductName>
        <ProductBrand>{product.brand}</ProductBrand>
        <ProductPrice>R$ {product.price.toFixed(2).replace('.', ',')}</ProductPrice>
        <WhatsAppButton onClick={handleWhatsAppClick}>
          Tenho Interesse
        </WhatsAppButton>
      </ProductInfo>
    </CardContainer>
  );
};

export default ProductCard;
