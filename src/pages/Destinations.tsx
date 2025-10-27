import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, ExternalLink, Loader2 } from "lucide-react";
import Layout from "@/components/Layout";
import SearchBar from "@/components/SearchBar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Destination {
  name: string;
  address: string;
  photoUrl?: string;
  mapsUrl: string;
}

const Destinations = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(false);

  // Popular destinations as fallback
  const popularDestinations: Destination[] = [
    {
      name: "Bali",
      address: "Pulau Bali, Indonesia",
      photoUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
      mapsUrl: "https://maps.google.com/?q=Bali,Indonesia",
    },
    {
      name: "Raja Ampat",
      address: "Papua Barat, Indonesia",
      photoUrl: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800",
      mapsUrl: "https://maps.google.com/?q=Raja+Ampat,Indonesia",
    },
    {
      name: "Gunung Bromo",
      address: "Jawa Timur, Indonesia",
      photoUrl: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800",
      mapsUrl: "https://maps.google.com/?q=Gunung+Bromo,Indonesia",
    },
    {
      name: "Labuan Bajo",
      address: "Nusa Tenggara Timur, Indonesia",
      photoUrl: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800",
      mapsUrl: "https://maps.google.com/?q=Labuan+Bajo,Indonesia",
    },
    {
      name: "Yogyakarta",
      address: "Daerah Istimewa Yogyakarta, Indonesia",
      photoUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800",
      mapsUrl: "https://maps.google.com/?q=Yogyakarta,Indonesia",
    },
    {
      name: "Lombok",
      address: "Nusa Tenggara Barat, Indonesia",
      photoUrl: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800",
      mapsUrl: "https://maps.google.com/?q=Lombok,Indonesia",
    },
  ];

  useEffect(() => {
    if (query) {
      searchDestinations(query);
    } else {
      setDestinations(popularDestinations);
    }
  }, [query]);

  const searchDestinations = async (searchQuery: string) => {
    setLoading(true);
    // TODO: Implement Google Places API integration
    // For now, we'll simulate a search with filtered popular destinations
    setTimeout(() => {
      const filtered = popularDestinations.filter(
        (dest) =>
          dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dest.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setDestinations(filtered.length > 0 ? filtered : popularDestinations);
      setLoading(false);
    }, 1000);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {query ? `Hasil Pencarian: "${query}"` : "Destinasi Wisata Populer"}
            </h1>
            <p className="text-xl text-white/90 mb-8">
              {query
                ? "Temukan destinasi impianmu"
                : "Jelajahi destinasi favorit wisatawan"}
            </p>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Mencari destinasi terbaik...</p>
            </div>
          ) : (
            <>
              {destinations.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-xl text-muted-foreground mb-4">
                    Tidak ada destinasi ditemukan
                  </p>
                  <p className="text-muted-foreground">
                    Coba kata kunci lain atau jelajahi destinasi populer kami
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {destinations.map((destination, index) => (
                    <Card
                      key={index}
                      className="group overflow-hidden hover:shadow-xl transition-all duration-300 animate-zoom-in border-border/50"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="relative overflow-hidden aspect-[4/3]">
                        <img
                          src={destination.photoUrl}
                          alt={destination.name}
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <CardContent className="p-6 space-y-4">
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {destination.name}
                        </h3>
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{destination.address}</span>
                        </div>
                        <Button
                          variant="outline"
                          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                          asChild
                        >
                          <a
                            href={destination.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Lihat di Google Maps
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
              
              {/* API Integration Notice */}
              <div className="mt-12 p-6 bg-accent/10 border border-accent/20 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">
                  <strong>Catatan:</strong> Untuk mengaktifkan pencarian real-time dengan Google Places API, 
                  Anda perlu menambahkan API key. Saat ini menampilkan destinasi populer sebagai contoh.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Destinations;
