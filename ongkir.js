const DATA_ZONA = [
  { id: "jabodetabek", nama: "Jabodetabek", tarifPerKg: 10000 },
  { id: "jawa", nama: "Pulau Jawa (Non-Jabodetabek)", tarifPerKg: 18000 },
  { id: "sumatra", nama: "Sumatra & Bali", tarifPerKg: 28000 },
  { id: "kalimantan_sulawesi", nama: "Kalimantan & Sulawesi", tarifPerKg: 38000 },
  { id: "indonesia_timur", nama: "Papua, Maluku & Nusa Tenggara", tarifPerKg: 55000 }
];

const DATA_KURIR = [
  { id: "reg", nama: "Reguler (2-4 Hari)", pengali: 1 },
  { id: "express", nama: "Express / Next Day (1 Hari)", pengali: 1.5 },
  { id: "kargo", nama: "Hemat / Kargo (4-7 Hari)", pengali: 0.8 }
];

function hitungOngkir(beratGram, zonaId, kurirId) {
  const zona = DATA_ZONA.find((z) => z.id === zonaId);
  const kurir = DATA_KURIR.find((k) => k.id === kurirId);

  if (!zona || !kurir || !beratGram || beratGram <= 0) {
    return 0;
  }

  const beratKg = Math.ceil(beratGram / 1000);
  const totalOngkir = Math.round((beratKg * zona.tarifPerKg * kurir.pengali) / 100) * 100;

  return totalOngkir;
}

function renderOpsiPengiriman() {
  const selectZona = document.getElementById("pilih-zona");
  const selectKurir = document.getElementById("pilih-kurir");

  if (selectZona && selectZona.options.length <= 1) {
    DATA_ZONA.forEach((zona) => {
      const option = document.createElement("option");
      option.value = zona.id;
      option.textContent = `${zona.nama} - Rp ${zona.tarifPerKg.toLocaleString("id-ID")}/kg`;
      selectZona.appendChild(option);
    });
  }

  if (selectKurir && selectKurir.options.length <= 1) {
    DATA_KURIR.forEach((kurir) => {
      const option = document.createElement("option");
      option.value = kurir.id;
      option.textContent = kurir.nama;
      selectKurir.appendChild(option);
    });
  }
}

document.addEventListener("DOMContentLoaded", renderOpsiPengiriman);