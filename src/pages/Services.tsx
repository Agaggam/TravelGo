import { FileText, Plane, Car, User, Hotel, CreditCard } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: "Pengurusan Visa",
      description:
        "Kami membantu proses pengurusan visa ke berbagai negara dengan cepat dan mudah. Tim profesional kami siap membantu melengkapi dokumen yang diperlukan.",
      features: [
        "Konsultasi gratis",
        "Proses cepat 3-7 hari kerja",
        "Garansi uang kembali jika ditolak",
        "Update status real-time",
      ],
    },
    {
      icon: Plane,
      title: "Pemesanan Tiket Pesawat",
      description:
        "Dapatkan tiket pesawat dengan harga terbaik untuk berbagai maskapai domestik dan internasional. Kemudahan pembayaran dengan berbagai metode.",
      features: [
        "Harga kompetitif",
        "Berbagai pilihan maskapai",
        "Reschedule & refund mudah",
        "Notifikasi perubahan jadwal",
      ],
    },
    {
      icon: Hotel,
      title: "Reservasi Hotel",
      description:
        "Pilihan hotel mulai dari budget hingga luxury di seluruh destinasi wisata. Partner resmi hotel-hotel terkemuka di seluruh dunia.",
      features: [
        "Hotel bintang 3-5",
        "Review asli pelanggan",
        "Best price guarantee",
        "Pembatalan fleksibel",
      ],
    },
    {
      icon: Car,
      title: "Layanan Antar Jemput",
      description:
        "Transportasi bandara yang nyaman dan aman. Sopir profesional dan kendaraan terawat siap melayani kebutuhan transportasi Anda.",
      features: [
        "Driver berpengalaman",
        "Kendaraan bersih & nyaman",
        "Harga flat, tidak ada biaya tambahan",
        "Pelacakan real-time",
      ],
    },
    {
      icon: User,
      title: "Tour Guide Profesional",
      description:
        "Panduan wisata berpengalaman yang siap menemani perjalanan Anda. Berbahasa Indonesia dan Inggris, dengan pengetahuan lokal yang mendalam.",
      features: [
        "Berpengalaman & berlisensi",
        "Pengetahuan budaya lokal",
        "Fleksibel dengan itinerary",
        "Foto & dokumentasi profesional",
      ],
    },
    {
      icon: CreditCard,
      title: "Travel Insurance",
      description:
        "Perlindungan komprehensif untuk perjalanan Anda. Lindungi diri dari risiko tak terduga dengan asuransi perjalanan terpercaya.",
      features: [
        "Coverage medical & baggage",
        "Klaim mudah & cepat",
        "24/7 emergency assistance",
        "Harga terjangkau",
      ],
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-dark/80" />
        </div>
        <div className="relative z-10 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Layanan Lengkap untuk Perjalanan Nyamanmu 🧳
          </h1>
          <p className="text-xl text-white/90">
            Semua kebutuhan travel dalam satu platform
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-border/50 animate-zoom-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Siap Memulai Petualanganmu?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran
            terbaik untuk perjalanan impianmu
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent hover:bg-accent-light text-accent-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
          >
            Hubungi Kami
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
