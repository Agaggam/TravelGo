import { Sparkles, Award, Shield, HeadphonesIcon } from "lucide-react";
import Layout from "@/components/Layout";
import SearchBar from "@/components/SearchBar";
import PackageCard from "@/components/PackageCard";
import TestimonialCard from "@/components/TestimonialCard";

const Home = () => {
  const packages = [
    {
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
      title: "Bali Getaway",
      location: "Bali, Indonesia",
      duration: "4 Hari 3 Malam",
      price: "Rp 3.500.000",
      description: "Nikmati keindahan pulau dewata dengan pantai eksotis dan budaya yang kaya",
    },
    {
      image: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800",
      title: "Explore Lombok",
      location: "Lombok, Indonesia",
      duration: "3 Hari 2 Malam",
      price: "Rp 2.800.000",
      description: "Jelajahi keindahan pantai Lombok dan Gili yang memukau",
    },
    {
      image: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800",
      title: "Wonderful Bromo",
      location: "Bromo, Jawa Timur",
      duration: "2 Hari 1 Malam",
      price: "Rp 1.500.000",
      description: "Saksikan sunrise spektakuler di Gunung Bromo",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Wijaya",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      rating: 5,
      comment:
        "Pengalaman traveling yang luar biasa! TravelGo membuat liburan keluarga kami sempurna. Pelayanan sangat memuaskan!",
      location: "Jakarta",
    },
    {
      name: "Budi Santoso",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      rating: 5,
      comment:
        "Harga terjangkau dengan kualitas service yang excellent. Highly recommended untuk yang mau liburan tanpa ribet!",
      location: "Surabaya",
    },
    {
      name: "Dina Pratiwi",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
      rating: 5,
      comment:
        "TravelGo benar-benar memahami kebutuhan traveler. Paket wisata yang ditawarkan sangat lengkap dan profesional.",
      location: "Bandung",
    },
  ];

  const features = [
    {
      icon: Award,
      title: "Harga Transparan",
      description: "Tidak ada biaya tersembunyi, semua sudah termasuk dalam paket",
    },
    {
      icon: HeadphonesIcon,
      title: "Pelayanan 24/7",
      description: "Tim customer service siap membantu kapan saja",
    },
    {
      icon: Shield,
      title: "Aman & Terpercaya",
      description: "Terdaftar resmi dengan ribuan pelanggan puas",
    },
    {
      icon: Sparkles,
      title: "Pengalaman Berkesan",
      description: "Destinasi pilihan dengan itinerary yang terencana sempurna",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center space-y-8 animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Temukan Petualangan
            <br />
            <span className="text-accent">Impianmu</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Jelajahi dunia dengan paket wisata terbaik dari TravelGo
          </p>
          <div className="pt-4">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Promo Packages */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Promo Bulan Ini ✈️
            </h2>
            <p className="text-lg text-muted-foreground">
              Pilihan terbaik untuk liburan impianmu
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="animate-zoom-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <PackageCard {...pkg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mengapa Memilih TravelGo?
            </h2>
            <p className="text-lg text-muted-foreground">
              Komitmen kami untuk pengalaman travelmu
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <feature.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Apa Kata Pelanggan Kami ❤️
            </h2>
            <p className="text-lg text-muted-foreground">
              Ribuan pelanggan puas telah mempercayai kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
