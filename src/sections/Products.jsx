
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import products from '../data/products'; // Importa os dados mockados
import ProductCard from '../components/ProductCard'; // Importa o componente do card

// --- Styled Components ---

const ProductsSection = styled.section`
  padding: 4rem 2rem;
  background-color: #f9f9f9; // Um cinza bem claro para a seção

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
  text-align: center;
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

const FilterContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 480px) {
    flex-direction: column; // Empilha os filtros em telas muito pequenas
    align-items: stretch;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 180px;

  @media (max-width: 480px) {
    min-width: unset; // Remove min-width em telas muito pequenas
    width: 100%; // Ocupa a largura total
  }
`;

const FilterLabel = styled.label`
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 0.5rem;
`;

const FilterInput = styled.input`
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  width: 100%;
`;

const FilterSelect = styled.select`
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  width: 100%;
  background-color: #fff;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); // Grid responsivo
  gap: 2rem; // Espaçamento entre os cards
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); // Cards menores em telas pequenas
    gap: 1rem;
  }
`;

// --- Componente React ---

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [filteredProducts, setFilteredProducts] = useState(products);

  // Obter categorias e marcas únicas dos produtos
  const categories = ['Todos', ...new Set(products.map(p => p.category))];
  const brands = ['Todas', ...new Set(products.map(p => p.brand))];

  useEffect(() => {
    let currentProducts = products;

    // Filtrar por termo de busca
    if (searchTerm) {
      currentProducts = currentProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoria
    if (selectedCategory !== 'Todos') {
      currentProducts = currentProducts.filter(product =>
        product.category === selectedCategory
      );
    }

    // Filtrar por marca
    if (selectedBrand !== 'Todas') {
      currentProducts = currentProducts.filter(product =>
        product.brand === selectedBrand
      );
    }

    setFilteredProducts(currentProducts);
  }, [searchTerm, selectedCategory, selectedBrand]);

  return (
    <ProductsSection id="produtos"> {/* O id="produtos" é a âncora para o link do menu */}
      <SectionTitle>Nossos Produtos</SectionTitle>

      <FilterContainer>
        <FilterGroup>
          <FilterLabel htmlFor="search">Buscar por Nome</FilterLabel>
          <FilterInput
            type="text"
            id="search"
            placeholder="Ex: Batom, Creme..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </FilterGroup>

        <FilterGroup>
          <FilterLabel htmlFor="category">Categoria</FilterLabel>
          <FilterSelect
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </FilterSelect>
        </FilterGroup>

        <FilterGroup>
          <FilterLabel htmlFor="brand">Marca</FilterLabel>
          <FilterSelect
            id="brand"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
          >
            {brands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </FilterSelect>
        </FilterGroup>
      </FilterContainer>

      <ProductGrid>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>Nenhum produto encontrado com os filtros aplicados.</p>
        )}
      </ProductGrid>
    </ProductsSection>
  );
};

export default Products;
