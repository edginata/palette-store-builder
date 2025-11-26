const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Tentang Talietnik
          </h1>
          
          <div className="prose prose-lg max-w-none space-y-6 font-body text-muted-foreground">
            <p className="text-lg leading-relaxed">
              Talietnik mulai berkegiatan di awal  2017,  launching secara resminya ditandai dengan penjualan di event konferensi gereja baptis SE Asia Pasifik di Jogja pada tanggal 18-21 September 2017
Talietnik sendiri menjual produk yang berbahan batik, lurik dan jumputan.  Alasan mengapa ketiga bahan tersebut yang digunakan karena bahan tersebut mudah diperoleh di sekeliling
Produk yang dijual bisa produk sendiri ato menjual produk orang lain( reseller) sesuai permintaan pelanggan. Baik itu untuk perseorangan maupun seragam
Adapun jenis produk yang dijual meliputi : Blus, Hem, Dress, Tote bag, Sprei, Taplak, Tatakan gelas, Bros, Selendang , Kaos, dan Clutch. 
Pemasaran dilakukan lewat sosial media Facebook, Instagram, WhatsApp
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
                <strong>Instagram:</strong> tining.talietnik 
              </p>
              <p className="leading-relaxed mb-2">
                <strong>Telepon:</strong> +6285693413822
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
