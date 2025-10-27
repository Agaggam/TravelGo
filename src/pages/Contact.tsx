import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Clock, ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Mohon lengkapi semua field");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Format email tidak valid");
      return;
    }

    toast.success("Pesan berhasil dikirim! Kami akan segera menghubungi Anda.");
    setFormData({ name: "", email: "", message: "" });
  };

  const faqs = [
    {
      question: "Bagaimana cara memesan paket wisata?",
      answer:
        "Anda bisa memesan melalui website kami dengan memilih paket yang diinginkan, atau menghubungi customer service kami via WhatsApp/telepon untuk bantuan pemesanan.",
    },
    {
      question: "Apakah bisa custom itinerary?",
      answer:
        "Tentu! Kami menyediakan layanan custom itinerary sesuai kebutuhan dan budget Anda. Tim kami akan membantu merancang perjalanan yang sempurna.",
    },
    {
      question: "Metode pembayaran apa saja yang tersedia?",
      answer:
        "Kami menerima transfer bank, kartu kredit, e-wallet (OVO, GoPay, Dana), dan cicilan 0% untuk pembelian tertentu.",
    },
    {
      question: "Apakah harga sudah termasuk asuransi perjalanan?",
      answer:
        "Harga paket belum termasuk asuransi perjalanan. Namun kami menyediakan opsi tambahan asuransi dengan harga yang sangat terjangkau.",
    },
    {
      question: "Bagaimana kebijakan pembatalan?",
      answer:
        "Kebijakan pembatalan bervariasi tergantung paket. Umumnya pembatalan 30 hari sebelum keberangkatan mendapat refund 50%, dan 7 hari sebelumnya tidak dapat refund. Detail lengkap ada di terms & conditions setiap paket.",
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
              "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-dark/80" />
        </div>
        <div className="relative z-10 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hubungi Kami 📞
          </h1>
          <p className="text-xl text-white/90">
            Kami siap membantu mewujudkan perjalanan impian Anda
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="animate-fade-in">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Kirim Pesan
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Nama Lengkap
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Masukkan nama Anda"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="nama@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Pesan
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tuliskan pesan atau pertanyaan Anda..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full min-h-[150px]"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-dark text-primary-foreground font-semibold py-6"
                    >
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 rounded-full p-3">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Alamat</h3>
                    <p className="text-muted-foreground">
                      Jl. Sudirman No. 123, Jakarta Pusat
                      <br />
                      DKI Jakarta 12190
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 rounded-full p-3">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Telepon</h3>
                    <p className="text-muted-foreground">
                      +62 21 1234 5678
                      <br />
                      +62 812 3456 7890 (WhatsApp)
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 rounded-full p-3">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground">
                      info@travelgo.com
                      <br />
                      support@travelgo.com
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 rounded-full p-3">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Jam Operasional</h3>
                    <p className="text-muted-foreground">
                      Senin - Jumat: 09:00 - 18:00 WIB
                      <br />
                      Sabtu: 09:00 - 15:00 WIB
                      <br />
                      Minggu & Libur: Tutup
                      <br />
                      <span className="text-primary font-medium">
                        Customer Service 24/7 via WhatsApp
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-lg text-muted-foreground">
                Temukan jawaban untuk pertanyaan umum
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Collapsible key={index}>
                  <Card className="border-border/50 hover:shadow-md transition-shadow">
                    <CollapsibleTrigger className="w-full">
                      <CardContent className="p-6 flex items-center justify-between gap-4 cursor-pointer">
                        <h3 className="font-semibold text-foreground text-left">
                          {faq.question}
                        </h3>
                        <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform duration-200" />
                      </CardContent>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="px-6 pb-6 pt-0">
                        <p className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
