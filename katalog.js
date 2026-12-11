const KATALOG = [
  { id: 1,  nama: "Baby Tee Butterfly",      tipe: "kaos",   gaya: "Y2K",        ukuran: "S",  harga: 65000,  berat: 150, kondisi: 9,  sold: false },
  { id: 2,  nama: "Low Rise Flare Jeans",    tipe: "celana", gaya: "Y2K",        ukuran: "M",  harga: 120000, berat: 600, kondisi: 8,  sold: false },
  { id: 3,  nama: "Mini Skirt Plaid",        tipe: "rok",    gaya: "Y2K",        ukuran: "S",  harga: 85000,  berat: 250, kondisi: 9,  sold: false },
  { id: 4,  nama: "Velvet Crop Top",         tipe: "kaos",   gaya: "Y2K",        ukuran: "M",  harga: 70000,  berat: 180, kondisi: 7,  sold: true  },
  { id: 5,  nama: "Levi's 501 Washed",       tipe: "celana", gaya: "Vintage",    ukuran: "L",  harga: 275000, berat: 700, kondisi: 8,  sold: false },
  { id: 6,  nama: "Corduroy Jacket Brown",   tipe: "jaket",  gaya: "Vintage",    ukuran: "L",  harga: 230000, berat: 900, kondisi: 8,  sold: false },
  { id: 7,  nama: "Flannel Shirt 90s",       tipe: "kemeja", gaya: "Vintage",    ukuran: "M",  harga: 95000,  berat: 350, kondisi: 9,  sold: false },
  { id: 8,  nama: "Knit Cardigan Cream",     tipe: "sweater",gaya: "Vintage",    ukuran: "XL", harga: 110000, berat: 500, kondisi: 7,  sold: false },
  { id: 9,  nama: "Floral Midi Dress 70s",   tipe: "dress",  gaya: "Vintage",    ukuran: "S",  harga: 150000, berat: 400, kondisi: 9,  sold: true  },
  { id: 10, nama: "Oversized Hoodie Stussy", tipe: "hoodie", gaya: "Streetwear", ukuran: "XL", harga: 325000, berat: 850, kondisi: 8,  sold: false },
  { id: 11, nama: "Cargo Pants Black",       tipe: "celana", gaya: "Streetwear", ukuran: "L",  harga: 185000, berat: 750, kondisi: 9,  sold: false },
  { id: 12, nama: "Graphic Tee Band",        tipe: "kaos",   gaya: "Streetwear", ukuran: "L",  harga: 90000,  berat: 220, kondisi: 8,  sold: false },
  { id: 13, nama: "Windbreaker Nike",        tipe: "jaket",  gaya: "Streetwear", ukuran: "M",  harga: 260000, berat: 450, kondisi: 9,  sold: false },
  { id: 14, nama: "Track Pants Adidas",      tipe: "celana", gaya: "Streetwear", ukuran: "M",  harga: 140000, berat: 500, kondisi: 8,  sold: true  },
  { id: 15, nama: "Denim Jacket Oversize",   tipe: "jaket",  gaya: "Streetwear", ukuran: "XL", harga: 210000, berat: 950, kondisi: 7,  sold: false },
  { id: 16, nama: "Tank Top Rhinestone",     tipe: "kaos",   gaya: "Y2K",        ukuran: "S",  harga: 55000,  berat: 120, kondisi: 10, sold: false }
];


const unsplash = (kode) =>
  "https://images.unsplash.com/photo-" + kode + "?auto=format&fit=crop&w=700&q=80";

const FOTO = {
  1:  unsplash("1503342217505-b0a15ec3261c"), 
  2:  unsplash("1517438476312-10d79c077509"), 
  3:  unsplash("1721182419659-a531bb3377c1"), 
  4:  unsplash("1521572163474-6864f9cf17ab"), 
  5:  unsplash("1517438476312-10d79c077509"), 
  6:  unsplash("1551537482-f2075a1d41f2"),    
  7:  unsplash("1591047139829-d91aecb6caea"), 
  8:  unsplash("1434389677669-e08b4cac3105"), 
  9:  unsplash("1619697078292-edcf81b525db"), 
  10: unsplash("1556821840-3a63f95609a7"),    
  11: unsplash("1517438476312-10d79c077509"), 
  12: unsplash("1521572163474-6864f9cf17ab"), 
  13: unsplash("1544022613-e87ca75a784a"),    
  14: unsplash("1517438476312-10d79c077509"), 
  15: unsplash("1551537482-f2075a1d41f2"),    
  16: unsplash("1503342217505-b0a15ec3261c")  
};

function renderKatalog() {
  const wadah = document.getElementById("katalog");
  if (!wadah) {
    console.error('renderKatalog: elemen id="katalog" tidak ditemukan di HTML');
    return;
  }

  let daftar = KATALOG;
  if (typeof terapkanFilter === "function") {
    const hasil = terapkanFilter();
    if (Array.isArray(hasil)) daftar = hasil;
  }

  const rupiah = (angka) => "Rp" + angka.toLocaleString("id-ID");

  if (daftar.length === 0) {
    wadah.innerHTML = '<p class="empty-msg">Tidak ada barang yang cocok dengan filter</p>';
    return;
  }

  wadah.innerHTML = daftar.map((b) => {
    const kelasSold = b.sold ? " sold-out" : "";
    const tombol = b.sold
      ? '<button type="button" class="btn-sold" disabled>Sold Out</button>'
      : `<button type="button" class="btn-primary" onclick="bukaCheckout(${b.id})">Beli Sekarang</button>`;

    return `
      <article class="card${kelasSold}" data-id="${b.id}">
        <div class="card-img-wrap">
          ${FOTO[b.id]
            ? `<img src="${FOTO[b.id]}" alt="${b.nama}" onerror="this.remove()" />`
            : `<div class="card-placeholder">${b.tipe}</div>`}
          <span class="badge-one">1 OF 1</span>
          ${b.sold ? '<span class="sold-stamp">SOLD OUT</span>' : ""}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>${b.gaya}</span>
            <span>Size: ${b.ukuran}</span>
            <span>${b.berat}g</span>
          </div>
          <h3>${b.nama}</h3>
          <p class="card-kondisi">Kondisi: ${b.kondisi}/10</p>
          <p class="price">${rupiah(b.harga)}</p>
          ${tombol}
        </div>
      </article>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", renderKatalog);