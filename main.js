let dataBarang = [] // array global untuk menyimpan data barang 

// fungsi format rupiah 1.000.000
function rupiah(angka) {
  return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// fungsi untuk menambah barang
function tambah() {
  let harga = Number(document.getElementById("hargainput").value)
  
  dataBarang.push(harga)
  
  document.getElementById("hargainput").value = ""
  
  tampilkan()
}

// fungsi menampilkan data
function tampilkan() {
  let total = 0
  let output = ""
  
  for (let i = 0; i < dataBarang.length; i++) {
    let harga = dataBarang[i]
    total += harga
    
    output += "Barang ke-" + (i + 1) + ": Rp " + rupiah(harga)
    + "<button onclick='hapusIndex(" + i + ")' class='hapus2'>Hapus</button> "
   + "<br>"
  }
  
  output += "<hr>Total: Rp " + rupiah(total)
  
  document.getElementById("hasil").innerHTML = output
}

// hapus barang terakhir
function hapus() {
  dataBarang.pop()
  tampilkan()
}

// reset semua
function reset() {
  dataBarang = []
  tampilkan()
}

// edit barang
function edit() {
  let index = Number(document.getElementById("nomor").value) - 1
  let harga = Number(document.getElementById("hargaedit").value)
  
  if (index >= 0 && index < dataBarang.length) {
    dataBarang[index] = harga
  } else {
    alert("Nomor barang tidak valid")
  }
  
  tampilkan()
  
  document.getElementById("nomor").value = ""
  document.getElementById("hargaedit").value = ""
}

// hapus berdasarkan nomor
function hapusnomor() {
  let index = Number(document.getElementById("nomorHapus").value) - 1
  
  if (index >= 0 && index < dataBarang.length) {
    dataBarang.splice(index, 1)
  } else {
    alert("Nomor Barang tidak valid")
  }
  
  tampilkan()
  
  document.getElementById("nomorHapus").value = ""
}
//
function hapusIndex(index) {
  // Tab to 
if (index >= 0 && index < dataBarang.length) {
  dataBarang.splice(index, 1)
} else {
  alert("Nomor Barang tidak valid")
}

tampilkan()
}