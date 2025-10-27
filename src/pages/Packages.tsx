import Layout from "@/components/Layout";
import PackageCard from "@/components/PackageCard";

const Packages = () => {
  const packages = [
    {
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
      title: "Bali Getaway",
      location: "Bali, Indonesia",
      duration: "4 Hari 3 Malam",
      price: "Rp 3.500.000",
      description: "Nikmati keindahan pulau dewata dengan pantai eksotis, pura megah, dan budaya yang kaya. Termasuk hotel bintang 4, tour guide, dan transportasi.",
    },
    {
      image: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800",
      title: "Explore Lombok",
      location: "Lombok, Indonesia",
      duration: "3 Hari 2 Malam",
      price: "Rp 2.800.000",
      description: "Jelajahi keindahan pantai Lombok dan 3 Gili yang memukau. Snorkeling, sunset, dan kuliner lokal terbaik.",
    },
    {
      image: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800",
      title: "Wonderful Bromo",
      location: "Bromo, Jawa Timur",
      duration: "2 Hari 1 Malam",
      price: "Rp 1.500.000",
      description: "Saksikan sunrise spektakuler di Gunung Bromo, jelajahi lautan pasir, dan nikmati keindahan Savana Teletubbies.",
    },
    {
      image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800",
      title: "Raja Ampat Paradise",
      location: "Raja Ampat, Papua",
      duration: "5 Hari 4 Malam",
      price: "Rp 8.500.000",
      description: "Surga bawah laut Indonesia dengan keindahan terumbu karang terbaik di dunia. Diving dan island hopping premium.",
    },
    {
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800",
      title: "Yogyakarta Heritage",
      location: "Yogyakarta, Indonesia",
      duration: "3 Hari 2 Malam",
      price: "Rp 2.200.000",
      description: "Jelajahi warisan budaya Jawa di Borobudur, Prambanan, Keraton, dan Malioboro. Lengkap dengan wisata kuliner.",
    },
    {
      image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800",
      title: "Labuan Bajo Adventure",
      location: "Labuan Bajo, NTT",
      duration: "4 Hari 3 Malam",
      price: "Rp 5.500.000",
      description: "Bertemu komodo asli, snorkeling di Pink Beach, dan sunset di Padar Island. Pengalaman tak terlupakan!",
    },
    {
      image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
      title: "Tokyo Wonder",
      location: "Tokyo, Jepang",
      duration: "6 Hari 5 Malam",
      price: "Rp 12.500.000",
      description: "Jelajahi keajaiban Tokyo dari kuil tradisional hingga teknologi modern. Termasuk tiket Disneyland dan tour guide berbahasa Indonesia.",
    },
    {
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
      title: "Paris Romance",
      location: "Paris, Prancis",
      duration: "7 Hari 6 Malam",
      price: "Rp 18.500.000",
      description: "Kota paling romantis di dunia! Menara Eiffel, Louvre, Champs-Élysées, dan cruise di Seine River.",
    },
    {
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
      title: "Dubai Luxury",
      location: "Dubai, UAE",
      duration: "5 Hari 4 Malam",
      price: "Rp 15.000.000",
      description: "Rasakan kemewahan Dubai! Burj Khalifa, Dubai Mall, Safari Gurun, dan hotel bintang 5 terbaik.",
    },
  ];

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-dark/80" />
        </div>
        <div className="relative z-10 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Temukan Paket Liburan Sempurna Untukmu 🌴
          </h1>
          <p className="text-xl text-white/90">
            Pilihan lengkap destinasi domestik dan internasional
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="animate-zoom-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <PackageCard {...pkg} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Packages;
