function welcomeMessage() {
  while (true) {
    let username = window.prompt('Masukkan nama depan Anda:');
    if (username) {
      let confirmName = window.confirm(`Apakah benar nama depan Anda ${username}?`);

      if (confirmName) {
        return username;
      } else {
        username = window.prompt('Masukkan nama depan Anda kembali:');
      }
    } else {
      window.alert('Nama tidak boleh kosong. Silakan coba lagi.');
    }
  }
}

function operationMathematics() {
  let angka1 = parseInt(document.getElementById('bil1').value);
  let angka2 = parseInt(document.getElementById('bil2').value);
  let operasiTerpilih = document.querySelector('input[name="option-mathematics"]:checked').value;

  let resultField = document.getElementById('result');
  if (resultField) {
    resultField.value = ''; // Clear previous result
  }

  if (isNaN(angka1) || isNaN(angka2)) {
    window.alert('Masukkan angka yang valid!');
    return;
  }

  let hasil;
  switch (operasiTerpilih) {
    case 'tambah':
      hasil = angka1 + angka2;
      break;
    case 'kurang':
      hasil = angka1 - angka2;
      break;
    case 'kali':
      hasil = angka1 * angka2;
      break;
    case 'bagi':
      // Kasus khusus untuk pembagian dengan nol
      if (angka2 === 0) {
        window.alert('Pembagi tidak boleh nol!');
        return;
      }
      hasil = angka1 / angka2;
      break;
    default:
      window.alert('Operasi tidak valid');
      return;
  }

  resultField.value = hasil;
}

// Panggil fungsi welcomeMessage saat halaman dimuat
window.onload = function() {
  let username = welcomeMessage();
  document.getElementById('welcome-message').innerText = `Selamat datang, ${username}!`;
};
