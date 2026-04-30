// script.js - Landing Page PSB Cerdas Bangsa

// Fungsi untuk validasi nomor WA sederhana (minimal angka)
function validatePhoneNumber(phone) {
    const phoneStr = phone.toString().trim();
    // Hapus spasi, tanda hubung, +62 dll sebelum validasi minimal
    const cleaned = phoneStr.replace(/[\s\-]/g, '');
    // Cek apakah hanya terdiri dari angka dan minimal 8 digit, maksimal 15
    const regex = /^[0-9]{8,15}$/;
    return regex.test(cleaned);
}

// Fungsi untuk menampilkan pesan di form
function showMessage(elementId, message, type) {
    const msgDiv = document.getElementById(elementId);
    msgDiv.innerHTML = `<div class="${type}">${message}</div>`;
    // Auto hilang setelah 5 detik
    setTimeout(() => {
        if (msgDiv) msgDiv.innerHTML = '';
    }, 5000);
}

// Event listener setelah DOM siap
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formPSB');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ambil nilai dari input
            const nama = document.getElementById('nama').value.trim();
            const jenjang = document.getElementById('jenjang').value;
            const ortu = document.getElementById('ortu').value.trim();
            let wa = document.getElementById('wa').value.trim();
            const alamat = document.getElementById('alamat').value.trim() || '-';
            
            // Validasi sederhana
            if (nama === '') {
                showMessage('form-message', '❌ Nama lengkap siswa harus diisi', 'error');
                return;
            }
            
            if (jenjang === '') {
                showMessage('form-message', '❌ Silakan pilih jenjang pendidikan', 'error');
                return;
            }
            
            if (ortu === '') {
                showMessage('form-message', '❌ Nama orang tua/wali harus diisi', 'error');
                return;
            }
            
            // Bersihkan nomor WA: hapus karakter non-digit
            let cleanWa = wa.replace(/\D/g, '');
            if (cleanWa.startsWith('0')) {
                cleanWa = '62' + cleanWa.substring(1);
            } else if (!cleanWa.startsWith('62') && cleanWa.length > 0) {
                // jika dimulai dengan angka 8xxx atau 1xxx tapi belum 62, tambahkan 62
                cleanWa = '62' + cleanWa;
            }
            
            // Validasi panjang minimal
            if (cleanWa.length < 10 || cleanWa.length > 15) {
                showMessage('form-message', '❌ Nomor WhatsApp tidak valid (minimal 10 digit, maksimal 15)', 'error');
                return;
            }
            
            // Data yang akan dikirim (untuk disimpan ke penyimpanan lokal / disiapkan ke WA)
            const pendaftar = {
                nama: nama,
                jenjang: jenjang,
                orangTua: ortu,
                wa: wa,
                alamat: alamat,
                tanggalDaftar: new Date().toLocaleString('id-ID')
            };
            
            // Simpan ke localStorage jika ingin (opsional)
            try {
                let history = localStorage.getItem('psb_pendaftar');
                let list = history ? JSON.parse(history) : [];
                list.push(pendaftar);
                localStorage.setItem('psb_pendaftar', JSON.stringify(list));
            } catch (err) {
                console.log('localStorage error non-kritis');
            }
            
            // Format pesan WA (bisa langsung dibuka user)
            const waMessage = `Halo Kak Admin Bimbel Cerdas Bangsa,

Saya ingin mendaftarkan siswa:

*Nama Siswa*: ${nama}
*Jenjang*: ${jenjang}
*Nama Orang Tua*: ${ortu}
*No WhatsApp*: ${wa}
*Alamat*: ${alamat}

Mohon info selanjutnya untuk proses pendaftaran. Terima kasih.`;
            
            // Encode pesan untuk URL
            const encodedMsg = encodeURIComponent(waMessage);
            const waUrl = `https://wa.me/${cleanWa.substring(0,1) === '6' ? cleanWa : '62' + cleanWa}?text=${encodedMsg}`;
            
            // Tampilkan pesan sukses + tombol konfirmasi buka WA
            const successHtml = `
                ✅ Pendaftaran berhasil dikirim!<br>
                Klik tombol di bawah untuk konfirmasi via WhatsApp ke Admin:
                <br><br>
                <a href="${waUrl}" target="_blank" style="display:inline-block; background:#25D366; color:white; padding:10px 18px; border-radius:40px; text-decoration:none; margin-top:12px;">
                    <i class="fab fa-whatsapp"></i> Kirim Pesan ke Admin
                </a>
                <p style="font-size:12px; margin-top:10px;">Setelah klik, data otomatis terkirim. Admin akan menghubungi Anda.</p>
            `;
            
            const msgDiv = document.getElementById('form-message');
            msgDiv.innerHTML = `<div class="success">${successHtml}</div>`;
            
            // Reset form (opsional)
            form.reset();
            
            // Scroll ke pesan sukses
            msgDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }
    
    // Efek smooth scroll untuk anchor link
    const allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
