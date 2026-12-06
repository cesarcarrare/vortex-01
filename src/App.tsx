import { useMemo, useState } from 'react';
import { LABS, PRODUCTS, type Product } from './data/products';
import type { Currency } from './utils/currency';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import {
  HardwareFilterDeck,
  type CategoryFilter,
  type ConditionFilter,
} from './components/HardwareFilterDeck';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { LabsSection } from './components/LabsSection';
import { Footer } from './components/Footer';
import { AudioDeck } from './components/AudioDeck';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('BRL');
  const [category, setCategory] = useState<CategoryFilter>('Todos');
  const [condition, setCondition] = useState<ConditionFilter>('Todas');
  const [lab, setLab] = useState<string>('Todos');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const featuredProducts = useMemo(
    () => [PRODUCTS[1], PRODUCTS[0], PRODUCTS[7]],
    []
  );

  const labNames = useMemo(() => LABS.map((l) => l.name), []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCategory =
        category === 'Todos' || product.category === category;
      const matchCondition =
        condition === 'Todas' || product.condition === condition;
      const matchLab = lab === 'Todos' || product.lab === lab;
      return matchCategory && matchCondition && matchLab;
    });
  }, [category, condition, lab]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => setCartItems([]);

  const handleResetFilters = () => {
    setCategory('Todos');
    setCondition('Todas');
    setLab('Todos');
  };

  const handleSelectLabFromSection = (labName: string) => {
    setLab(labName);
    setCategory('Todos');
    setCondition('Todas');
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0C0D] text-[#F6F6F6]">
      <Header
        currency={currency}
        onCurrencyChange={setCurrency}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero
          featuredProducts={featuredProducts}
          currency={currency}
          onInspectProduct={setSelectedProduct}
        />

        <section
          id="catalogo"
          className="border-t border-[#605D5B]/35 bg-[#0B0C0D] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#F6F6F6]">
                Catálogo de hardware
              </h2>
              <p className="max-w-[52ch] text-[15px] text-[#A1A1AA]">
                Combine categoria, condição e lab criador no painel abaixo.
                Clique em qualquer unidade para abrir a ficha técnica completa.
              </p>
            </div>

            <HardwareFilterDeck
              products={PRODUCTS}
              filteredCount={filteredProducts.length}
              category={category}
              onCategoryChange={setCategory}
              condition={condition}
              onConditionChange={setCondition}
              lab={lab}
              onLabChange={setLab}
              labs={labNames}
              currency={currency}
              onCurrencyChange={setCurrency}
              onReset={handleResetFilters}
            />

            {filteredProducts.length === 0 ? (
              <div className="mt-px border border-[#605D5B]/45 bg-[#131517] px-6 py-16 text-center">
                <p className="text-[15px] font-medium text-[#F6F6F6]">
                  Nenhuma unidade encontrada para esta combinação de filtros.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 bg-[#FA5F05] px-5 py-2.5 text-[14px] font-semibold text-[#0B0C0D] transition-colors duration-150 hover:bg-[#ff7426]"
                >
                  Restaurar catálogo completo
                </button>
              </div>
            ) : (
              <div className="mt-px grid grid-cols-1 gap-px border border-t-0 border-[#605D5B]/45 bg-[#605D5B]/45 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    onInspect={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <LabsSection
          activeLab={lab}
          onSelectLab={handleSelectLabFromSection}
        />
      </main>

      <Footer />

      <AudioDeck />

      <ProductModal
        product={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        currency={currency}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
