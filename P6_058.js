let daftarTugas = [];

function tambahTugas() {
    const input = document.getElementById("inputTugas");
    const teks = input.value.trim();

    if (teks) {
        daftarTugas.push({ text: teks, completed: false });
        console.log(`Tugas "${teks}" berhasil ditambahkan`);
        input.value = "";
        alert(`Tugas "${teks}" berhasil ditambahkan`);
        tampilkanTugas();
    } else {
        alert("Masukkan tugas yang valid");
    }
}

function tampilkanTugas() {
    const list = document.getElementById('listTugas');
    list.innerHTML = ''; // Kosongkan daftar sebelum ditampilkan

    if (daftarTugas.length === 0) {
        list.innerHTML = '<li>Tidak ada tugas.</li>';
        return;
    }

    daftarTugas.forEach((tugas, index) => {
        const li = document.createElement('li');

        // Checkbox untuk menandai selesai
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tugas.completed;
        checkbox.onchange = () => tandaiSelesai(index);

        // Span teks tugas
        const span = document.createElement('span');
        span.textContent = tugas.text;
        if (tugas.completed) span.classList.add('completed');

        // Tombol hapus
        const btnHapus = document.createElement('button');
        btnHapus.textContent = 'Hapus';
        btnHapus.style.marginLeft = '10px';
        btnHapus.onclick = () => hapusTugas(index);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btnHapus);
        list.appendChild(li);
    });
}

// Tandai tugas selesai
function tandaiSelesai(index) {
    daftarTugas[index].completed = !daftarTugas[index].completed;
    tampilkanTugas();
}

// Hapus tugas
function hapusTugas(index) {
    const tugasTerhapus = daftarTugas.splice(index, 1);
    alert(`Tugas "${tugasTerhapus[0].text}" berhasil dihapus.`);
    tampilkanTugas();
}
