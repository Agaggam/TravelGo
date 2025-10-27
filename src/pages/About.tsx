import { Target, Eye, Users, Award } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Harga Transparan",
      description:
        "Tidak ada biaya tersembunyi. Semua harga yang ditampilkan sudah all-in dan final.",
    },
    {
      icon: Users,
      title: "Pelayanan 24/7",
      description:
        "Tim customer service profesional siap membantu kapan saja Anda membutuhkan.",
    },
    {
      icon: Award,
      title: "Tim Profesional",
      description:
        "Tour guide dan staff berpengalaman dengan pengetahuan mendalam tentang destinasi.",
    },
    {
      icon: Eye,
      title: "Testimoni Positif",
      description:
        "Ribuan pelanggan puas yang telah mempercayai kami untuk perjalanan mereka.",
    },
  ];

  const team = [
    {
      name: "Ahmad Susanto",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    },
    {
      name: "Siti Nurhaliza",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    },
    {
      name: "Budi Hartono",
      role: "Lead Travel Consultant",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      name: "Dewi Lestari",
      role: "Customer Relations Manager",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-dark/80" />
        </div>
        <div className="relative z-10 text-center animate-fade-in container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tentang TravelGo
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Mewujudkan impian perjalanan Anda sejak 2015
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Siapa Kami
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  TravelGo lahir dari passion untuk membantu setiap orang menemukan
                  dan menikmati destinasi impian mereka. Didirikan pada tahun 2015,
                  kami telah membantu lebih dari 50.000+ wisatawan mewujudkan
                  perjalanan yang berkesan.
                </p>
                <p>
                  Kami percaya bahwa traveling bukan hanya tentang berpindah dari
                  satu tempat ke tempat lain, tetapi tentang pengalaman,
                  pembelajaran, dan kenangan yang akan diingat selamanya. Oleh
                  karena itu, kami berkomitmen untuk memberikan pelayanan terbaik
                  dan menciptakan perjalanan yang sempurna untuk setiap pelanggan.
                </p>
                <p>
                  Dengan tim profesional yang berpengalaman, partnership dengan
                  ribuan hotel dan maskapai di seluruh dunia, serta dedikasi untuk
                  kepuasan pelanggan, TravelGo terus berkembang menjadi salah satu
                  agen perjalanan digital terpercaya di Indonesia.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <Target className="h-8 w-8 text-primary" />
                    Misi Kami
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Membuat perjalanan menjadi mudah, terjangkau, dan berkesan
                    untuk semua orang. Kami berkomitmen untuk terus berinovasi dan
                    memberikan value terbaik bagi pelanggan.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <Eye className="h-8 w-8 text-accent" />
                    Visi Kami
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Menjadi platform travel digital terdepan yang menghubungkan
                    mimpi dengan destinasi, serta memberdayakan setiap orang untuk
                    menjelajahi dunia.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-lg text-muted-foreground">
              Keunggulan yang membuat TravelGo berbeda
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 animate-zoom-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary transition-all">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tim Kami
            </h2>
            <p className="text-lg text-muted-foreground">
              Kenali orang-orang di balik TravelGo
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
