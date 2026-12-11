let barangAktif = null;
let pembayaranSelesai = false;

function formatUangCheckout(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function perbaruiInfoStok() {
  const jumlahSold = KATALOG.filter((b) => b.sold).length;
  const elTersedia = document.getElementById("countAvailable");
  const elSold = document.getElementById("countSold");
  if (elTersedia) elTersedia.textContent = KATALOG.length - jumlahSold;
  if (elSold) elSold.textContent = jumlahSold;
}

function hitungRingkasanCheckout() {
  if (!barangAktif) return;

  const zonaId = document.getElementById("pilih-zona").value;
  const kurirId = document.getElementById("pilih-kurir").value;

  const ongkir = hitungOngkir(barangAktif.berat, zonaId, kurirId);
  const beratKg = Math.max(1, Math.ceil(barangAktif.berat / 1000));
  const total = barangAktif.harga + ongkir;

  document.getElementById("summaryItemPrice").textContent = formatUangCheckout(barangAktif.harga);
  document.getElementById("summaryWeight").textContent = `${barangAktif.berat} g (${beratKg} kg)`;
  document.getElementById("summaryShipping").textContent = formatUangCheckout(ongkir);
  document.getElementById("summaryTotal").textContent = formatUangCheckout(total);
}
function tutupModalCheckout() {
  const modal = document.getElementById("checkoutModal");
  const form = document.getElementById("paymentForm");

  barangAktif = null;
  if (form) form.reset();
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
}

function bukaCheckout(id) {
  if (barangAktif) return;

  const barang = KATALOG.find((b) => b.id === Number(id));
  if (!barang || barang.sold) return;

  barang.sold = true;
  barangAktif = barang;
  pembayaranSelesai = false;

  renderKatalog();
  perbaruiInfoStok();

  document.getElementById("selectedItemSummary").innerHTML =
    `<strong>${barang.nama}</strong> — Gaya: ${barang.gaya} | Ukuran: ${barang.ukuran} | Stok: 1`;

  document.getElementById("paymentForm").reset();
  hitungRingkasanCheckout();

  const modal = document.getElementById("checkoutModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function batalCheckout() {
  if (barangAktif && !pembayaranSelesai) {
    barangAktif.sold = false;
    renderKatalog();
    perbaruiInfoStok();
  }
  tutupModalCheckout();
}

function prosesBayar() {
  if (!barangAktif) return;

  const elNama = document.getElementById("buyerName");
  const nama = elNama.value.trim();
  const zonaId = document.getElementById("pilih-zona").value;
  const kurirId = document.getElementById("pilih-kurir").value;

  if (nama === "") {
    alert("Nama pembeli wajib diisi.");
    elNama.focus();
    return;
  }
  if (!zonaId || !kurirId) {
    alert("Pilih zona dan jenis pengiriman dulu.");
    return;
  }
  const ongkir = hitungOngkir(barangAktif.berat, zonaId, kurirId);
  const total = barangAktif.harga + ongkir;
  const namaBarang = barangAktif.nama;

  pembayaranSelesai = true;
  alert(
    `Pembayaran berhasil!\n\nPembeli : ${nama}\nBarang  : ${namaBarang}\nTotal   : ${formatUangCheckout(total)}\n\nStatus barang tetap SOLD OUT.`
  );

  tutupModalCheckout();
  renderKatalog();
  perbaruiInfoStok();
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");
  const tombolTutup = document.getElementById("closeModalBtn");
  const tombolBatal = document.getElementById("cancelPayBtn");
  const pilihZona = document.getElementById("pilih-zona");
  const pilihKurir = document.getElementById("pilih-kurir");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      prosesBayar();
    });
  }
  if (tombolTutup) tombolTutup.addEventListener("click", batalCheckout);
  if (tombolBatal) tombolBatal.addEventListener("click", batalCheckout);
  if (pilihZona) pilihZona.addEventListener("change", hitungRingkasanCheckout);
  if (pilihKurir) pilihKurir.addEventListener("change", hitungRingkasanCheckout);

  perbaruiInfoStok();
});
