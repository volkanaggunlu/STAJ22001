import CategoryProductShowcase from "@/components/organisms/CategoryProductShowcase";
import PrimaryLinkButton from "@/components/atoms/PrimaryLinkButton";
import { Cpu, CircuitBoard, Wrench, Printer, TrendingUp, Star } from "lucide-react";

export default function ProductShowcases() {
  return (
    <div id="categories" className="w-full">
      {/* Categories Section */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              Ürün Kategorileri
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2">
              Arduino'dan 3D baskıya kadar ihtiyacın olan tüm elektronik komponentler ve hobi ürünleri
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-blue-200 transition-colors">
                <Cpu className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Elektronik Komponentler</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">Arduino, Raspberry Pi, sensörler ve elektronik parçalar</p>
              <PrimaryLinkButton href="/magaza/elektronik" className="w-full text-sm sm:text-base">
                Keşfet
              </PrimaryLinkButton>
            </div>

            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-green-200 transition-colors">
                <CircuitBoard className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">IoT & Arduino</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">Arduino kartları, ESP32, IoT projeleri ve diğerleri</p>
              <PrimaryLinkButton href="/magaza/arduino" className="w-full text-sm sm:text-base">
                Keşfet
              </PrimaryLinkButton>
            </div>

            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-purple-200 transition-colors">
                <Printer className="w-7 h-7 sm:w-8 sm:h-8 text-purple-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">3D Yazıcı & Filament</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">3D yazıcı malzemeleri, PLA filament ve aksesuarlar</p>
              <PrimaryLinkButton href="/magaza/3d-yazici" className="w-full text-sm sm:text-base">
                Keşfet
              </PrimaryLinkButton>
            </div>

            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-orange-200 transition-colors">
                <Wrench className="w-7 h-7 sm:w-8 sm:h-8 text-orange-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Hobi Malzemeleri</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">Maket bıçağı, el aletleri ve hobi ürünleri</p>
              <PrimaryLinkButton href="/magaza/hobi-malzemeleri" className="w-full text-sm sm:text-base">
                Keşfet
              </PrimaryLinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products Section */}


      {/* Featured Products - Database'den gerçek ürünleri çek */}
      <div className="px-4">
        <CategoryProductShowcase 
          category="elektronik" 
          title="Elektronik Komponentler" 
          subtext="Arduino, ESP32 ve LED ürünleri"
          expanded={true} 
        />

        <CategoryProductShowcase 
          category="arduino" 
          title="Arduino & IoT Ürünleri" 
          subtext="Geliştirme kartları ve modülleri"
          expanded={true} 
        />

        <CategoryProductShowcase 
          category="3d-yazici" 
          title="3D Yazıcı Ürünleri" 
          subtext="Filament ve 3D yazıcı malzemeleri"
          expanded={false} 
        />

        <CategoryProductShowcase 
          category="hobi-malzemeleri" 
          title="Hobi & El Aletleri" 
          subtext="Maket ve hobi ürünleri"
          expanded={false} 
        />
      </div>

      <div className="text-center py-6 sm:py-8 px-4">
        <PrimaryLinkButton 
          href="/magaza" 
          className="mb-4 px-6 sm:px-8 py-3 text-base sm:text-lg w-full sm:w-auto max-w-sm hover:bg-[#fed233] hover:border-[#fed233] hover:text-slate-800 transition-all duration-300"
        >
          TÜM ÜRÜNLERİ GÖR
        </PrimaryLinkButton>
      </div>
    </div>
  );
} 