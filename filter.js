function terapkanFilter() {
  const selectGaya = document.getElementById("filterStyle");
  const selectUkuran = document.getElementById("filterSize");
  const inputCari = document.getElementById("searchInput");

  const gayaDipilih = selectGaya && selectGaya.value ? selectGaya.value : "ALL";
  const ukuranDipilih = selectUkuran && selectUkuran.value ? selectUkuran.value : "ALL";
  const kataKunci = inputCari ? inputCari.value.trim().toLowerCase() : "";

  const hasil = KATALOG.filter((item) => {
    const cocokGaya = gayaDipilih === "ALL" || item.gaya === gayaDipilih;
    const cocokUkuran = ukuranDipilih === "ALL" || item.ukuran === ukuranDipilih;
    const cocokNama = kataKunci === "" || item.nama.toLowerCase().includes(kataKunci);
    return cocokGaya && cocokUkuran && cocokNama;
  });

  return hasil;
}
function resetFilter() {
  const selectGaya = document.getElementById("filterStyle");
  const selectUkuran = document.getElementById("filterSize");
  const inputCari = document.getElementById("searchInput");

  if (selectGaya) selectGaya.value = "ALL";
  if (selectUkuran) selectUkuran.value = "ALL";
  if (inputCari) inputCari.value = "";

  renderKatalog();
}

document.addEventListener("DOMContentLoaded", () => {
  const selectGaya = document.getElementById("filterStyle");
  const selectUkuran = document.getElementById("filterSize");
  const inputCari = document.getElementById("searchInput");
  const tombolReset = document.getElementById("resetBtn");

  if (selectGaya) {
    selectGaya.addEventListener("change", renderKatalog);
  }

  if (selectUkuran) {
    selectUkuran.addEventListener("change", renderKatalog);
  }

  if (inputCari) {
    inputCari.addEventListener("input", renderKatalog);
  }

  if (tombolReset) {
    tombolReset.addEventListener("click", resetFilter);
  }
});
