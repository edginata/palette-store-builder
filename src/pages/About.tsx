const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Tentang Talietnik Batik Emporium
          </h1>
          
          <div className="prose prose-lg max-w-none space-y-6 font-body text-muted-foreground">
            <p className="text-lg leading-relaxed">
              Talietnik Batik Emporium adalah destinasi terpercaya untuk koleksi batik berkualitas tinggi 
              dengan desain tradisional dan modern. Kami berkomitmen untuk melestarikan warisan budaya Indonesia 
              sambil menghadirkan inovasi dalam setiap karya batik kami.
            </p>

            <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-4">
              Misi Kami
            </h2>
            <p className="leading-relaxed">
              Menghadirkan batik berkualitas tinggi yang menggabungkan nilai tradisional dengan sentuhan 
              kontemporer, serta mendukung pengrajin lokal dalam melestarikan seni batik Indonesia.
            </p>

            <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-4">
              Koleksi Kami
            </h2>
            <ul className="list-disc list-inside space-y-2 leading-relaxed">
              <li><strong>Batik Tulis:</strong> Karya seni batik dengan teknik tulis tangan tradisional</li>
              <li><strong>Batik Cap:</strong> Batik dengan motif yang dicetak menggunakan cap tembaga</li>
              <li><strong>Batik Printing:</strong> Desain modern dengan teknik printing berkualitas tinggi</li>
            </ul>

            <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-4">
              Keunggulan Kami
            </h2>
            <ul className="list-disc list-inside space-y-2 leading-relaxed">
              <li>Bahan berkualitas tinggi dan nyaman dipakai</li>
              <li>Desain eksklusif dari pengrajin berpengalaman</li>
              <li>Harga kompetitif dengan kualitas terjamin</li>
              <li>Layanan pelanggan yang responsif dan profesional</li>
              <li>Pengiriman ke seluruh Indonesia</li>
            </ul>

            <div className="bg-gradient-card p-8 rounded-lg mt-8 border border-border">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Hubungi Kami
              </h2>
              <p className="leading-relaxed mb-2">
                <strong>Email:</strong> info@talietnik.com
              </p>
              <p className="leading-relaxed mb-2">
                <strong>Telepon:</strong> +62 812-3456-7890
              </p>
              <p className="leading-relaxed">
                <strong>Jam Operasional:</strong> Senin - Sabtu, 09.00 - 18.00 WIB
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
