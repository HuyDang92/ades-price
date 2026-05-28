import { Hero } from "./components/Hero";
import { FilterSection } from "./components/FilterSection";
import { ProductCard, ProductData } from "./components/ProductCard";
import { FloatingChat } from "./components/FloatingChat";

const mockProducts: ProductData[] = [
  {
    id: "1",
    category: "Tài khoản AI",
    title: "Tài Khoản ChatGPT",
    priceRange: { min: "169.000đ", max: "439.000đ" },
    packages: [
      { name: "Tài khoản Chat GPT dùng chung", duration: "1 tháng", price: "169.000đ" },
      { name: "Tài khoản Chat GPT dùng chung", duration: "2 tháng", price: "269.000đ" },
      { name: "Tài khoản ChatGPT PLUS cấp sẵn", duration: "1 tháng", price: "300.000đ" },
      { name: "Tài khoản Chat GPT dùng chung", duration: "3 tháng", price: "399.000đ" },
      { name: "Nâng cấp Chat GPT Plus", duration: "1 tháng", price: "439.000đ" },
    ],
  },
  {
    id: "2",
    category: "Học lập trình, Tài khoản AI",
    title: "Tài Khoản Claude AI Pro/Opus",
    priceRange: { min: "429.000đ", max: "1.799.000đ" },
    packages: [
      { name: "Nâng cấp Claude AI Pro", duration: "1 tháng", price: "429.000đ" },
      { name: "Nâng cấp Claude AI Max 5X", duration: "1 tháng", price: "1.799.000đ" },
    ],
  },
  {
    id: "3",
    category: "Học lập trình, Tài khoản AI",
    title: "Tài Khoản Codecademy Pro",
    priceRange: { min: "299.000đ", max: "399.000đ" },
    packages: [
      { name: "Tài khoản Codecademy Pro", duration: "6 tháng", price: "299.000đ" },
      { name: "Tài khoản Codecademy Pro", duration: "12 tháng", price: "399.000đ" },
    ],
  },
  {
    id: "4",
    category: "Phần mềm bản quyền, Tài khoản AI",
    title: "Tài Khoản Copilot Pro",
    priceRange: { min: "99.000đ", max: "499.000đ" },
    packages: [
      { name: "Nâng Cấp Copilot Pro (tặng kèm office)", duration: "1 tháng", price: "99.000đ" },
      { name: "Nâng Cấp Copilot Pro (tặng kèm office)", duration: "3 tháng", price: "249.000đ" },
      { name: "Nâng Cấp Copilot Pro (tặng kèm office)", duration: "12 tháng", price: "499.000đ" },
    ],
  },
];

export default function App() {
  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-[#5896FA]/20 selection:text-[#5F84EC] relative" style={{
        background: "#dde4f0",
        backgroundImage: "linear-gradient(rgba(140,160,210,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(140,160,210,0.18) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}>
      {/* Background Ambient Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[60vw] h-[60vw] rounded-full blur-[120px]" style={{ background: "radial-gradient(circle, rgba(120,160,255,0.45) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[55vw] h-[55vw] rounded-full blur-[110px]" style={{ background: "radial-gradient(circle, rgba(160,120,255,0.35) 0%, transparent 70%)" }} />
        <div className="absolute top-[30%] left-[50%] w-[40vw] h-[40vw] rounded-full blur-[90px]" style={{ background: "radial-gradient(circle, rgba(100,200,255,0.25) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10">
        <main>
          <Hero />

          <FilterSection />

          {/* Product List Section */}
          <section className="py-6 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 drop-shadow-sm">
                  AI & tự động hóa
                </h2>
                <span className="px-2.5 py-1 rounded-full glass text-slate-600 text-sm font-medium">
                  18 sản phẩm
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {mockProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </main>

        <FloatingChat />
      </div>
    </div>
  );
}
