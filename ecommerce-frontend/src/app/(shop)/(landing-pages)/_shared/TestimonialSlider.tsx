// components/TestimonialSlider.js
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    title: "SONUNDA ÖRGÜ ÖREBİLİYORUM!",
    name: "M. A.",
    text: "Paketlemesi, içindeki malzemelerin kalitesi, öğretici videoları ve ekibin muhteşem ilgisiyle gerçekten bayıldığım bir iş oldu. Turşuhan Turşunaz ördüm, Gıtgıtcan ördüm ve sıra Filuzede 🙈 kesinlikle videolar çok açıklayıcı yeni başlayanlar için uygun çünkü elime dikiş iğnesi bile alıp bir şey dikmemiş biriyim diyebilirdim. Artık bir yırtık olursa dikmekten hiç çekinmem elim alışıyor yavaş yavaş videolar sayesinde 💕",
    image: "/landing-page/5-reasons-why/gitgitcan-testimonial.jpeg",
  },
  {
    id: 2,
    title: "BEN YAPABİLİYOSAM SİZ DE YAPARSINIZ!",
    name: "K. B.",
    text: "Videodaki anlatım dilinin yalınlığına bayıldım! Sanli yıllardır örüyomuşum gibi mükemmele yakın ürün çıkardım bencee😂 İlk defa deniyorum bu aradaaa. İlgi,alakaya zaten diyecek bir şey yok! Teşekkür ederim çokca",
    image: "/landing-page/5-reasons-why/filuze-testimonial.jpeg",
  },
  {
    id: 3,
    title: "BU SETE BAYILDIM!",
    name: "E. D.",
    text: "Hayatımda ilk defa amigurumi örgü denedim ve çok keyif aldım, örgü kılavuzunda bulunan QR kodu okutunca çıkan eğitim videosu çok açıklayıcı ve öğretici oldu, acemi olduğumdan dolayı bazı hatalar var ama sonuçtan çok memnunum, harika bir kit.",
    image: "/landing-page/5-reasons-why/uzayli-corc-testimonial.webp",
  },
  // Add more testimonials as needed
];

const TestimonialSlider = () => {
  return (
    <div className="relative overflow-hidden w-full pt-8">
      <div className="flex animate-slide">
        {/* Duplicate testimonials to create a seamless loop */}
        {[...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
          <div key={index} className="inline-block min-w-96">
            <div className="bg-white rounded-lg p-4 flex flex-col items-center">
              <div className="relative w-40 h-40 mb-2">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-full"
                />
              </div>
              <h3 className="font-semibold text-base mb-1 text-center">{testimonial.title}</h3>
              <p className="text-gray-600 text-center text-sm">{testimonial.text}</p>
              <h3 className="font-semibold text-sm mb-1 text-center">{testimonial.name} - doğrulanmış müşteri</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Styled JSX for custom keyframe animation */}
      <style jsx>{`
        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            /* Translate by 2000% of the total container width,
               which works with the duplicated testimonials for a seamless loop */
            transform: translateX(-2000%);
          }
        }
        .animate-slide {
          animation: slide 120s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default TestimonialSlider;
