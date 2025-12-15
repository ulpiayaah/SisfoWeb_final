// --- script.js (FINAL DAN LENGKAP) ---

// Data Simulasi Lengkap
let suratData = [
    { no: 1, nomor_surat: 'SM/001/P-8/XII/2025', pengirim_penerima: 'Dinas Pendidikan Kota', perihal: 'Undangan Workshop Kurikulum Merdeka', tanggal: '12-12-2025', status: 'Baru', tipe: 'masuk' },
    { no: 2, nomor_surat: 'SK/015/TU/XII/2025', pengirim_penerima: 'Orang Tua Murid Kelas XI', perihal: 'Pemberitahuan Kegiatan Karya Wisata', tanggal: '10-12-2025', status: 'Selesai', tipe: 'keluar' },
    { no: 3, nomor_surat: 'SM/002/ORTU/XII/2025', pengirim_penerima: 'Orang Tua Murid Kelas X', perihal: 'Permohonan Cuti Sakit Siswa', tanggal: '08-12-2025', status: 'Diproses', tipe: 'masuk' },
    { no: 4, nomor_surat: 'SK/016/TU/XII/2025', pengirim_penerima: 'Kementerian Agama Kota', perihal: 'Permintaan Data Siswa Beragama Islam', tanggal: '09-12-2025', status: 'Selesai', tipe: 'keluar' }
];

document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.getElementById('wrapper');
    const menuToggle = document.getElementById('menu-toggle');
    const contentContainer = document.getElementById('content-container');
    const navLinks = document.querySelectorAll('.list-group-item-action');

    // 1. Toggle Sidebar Functionality
    menuToggle.addEventListener('click', function(e) {
        e.preventDefault();
        sidebar.classList.toggle('toggled');
    });

    // 2. Data Initialization Functions

    function initializeSuratMasuk() {
        const tableBody = document.getElementById('suratMasukTableBody');
        if (!tableBody) return;
        
        tableBody.innerHTML = ''; 
        const dataMasuk = suratData.filter(s => s.tipe === 'masuk');

        dataMasuk.forEach(surat => {
            let statusBadge;
            if (surat.status === 'Baru') statusBadge = 'bg-danger';
            else if (surat.status === 'Diproses') statusBadge = 'bg-warning text-dark';
            else statusBadge = 'bg-primary';

            const row = `
                <tr>
                    <td>${surat.no}</td>
                    <td>${surat.nomor_surat}</td>
                    <td>${surat.pengirim_penerima}</td>
                    <td>${surat.perihal}</td>
                    <td>${surat.tanggal}</td>
                    <td><span class="badge ${statusBadge}">${surat.status}</span></td>
                    <td>
                        <button class="btn btn-info btn-sm me-1"><i class="fas fa-eye"></i></button>
                        <button class="btn btn-warning btn-sm"><i class="fas fa-edit"></i></button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    }

    function initializeSuratKeluar() {
        const tableBody = document.getElementById('suratKeluarTableBody');
        if (!tableBody) return;
        
        tableBody.innerHTML = ''; 
        const dataKeluar = suratData.filter(s => s.tipe === 'keluar');

        dataKeluar.forEach(surat => {
            const row = `
                <tr>
                    <td>${surat.no}</td>
                    <td>${surat.nomor_surat}</td>
                    <td>${surat.pengirim_penerima}</td>
                    <td>${surat.perihal}</td>
                    <td>${surat.tanggal}</td>
                    <td><span class="badge bg-primary">${surat.status}</span></td>
                    <td>
                        <button class="btn btn-info btn-sm me-1"><i class="fas fa-eye"></i></button>
                        <button class="btn btn-success btn-sm"><i class="fas fa-print"></i> Cetak</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    }

    // Fungsi untuk MENGHANDLE PENAMBAHAN SURAT BARU
    function initializeTambahSurat() {
        const form = document.getElementById('formTambahSurat');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            // SIMULASI PENAMBAHAN DATA BARU KE ARRAY
            const newId = suratData.length + 1;
            const newSurat = {
                no: newId,
                nomor_surat: data.nomor_surat,
                pengirim_penerima: data.pengirim_penerima,
                perihal: data.perihal,
                tanggal: data.tanggal_surat, 
                status: 'Selesai', 
                tipe: data.tipe_surat
            };
            
            suratData.push(newSurat); 
            
            alert(`Surat ${data.tipe_surat.toUpperCase()} dengan No. ${data.nomor_surat} berhasil dicatat.`);
            
            // Redirect ke daftar surat yang baru ditambahkan
            const redirectPage = data.tipe_surat === 'masuk' ? 'surat_masuk' : 'surat_keluar';
            window.location.hash = redirectPage;
            
            // Memaksa klik pada link navigasi untuk memuat halaman baru
            document.querySelector(`[data-page="${redirectPage}"]`).click(); 
        });
    }


    // 3. Dynamic Content Loader (Inti dari SPA)
    async function loadPage(pageName) {
        
        let filename = pageName.replace(/_/g, ' '); 
        const url = `${filename}.html`;
        
        try {
            contentContainer.innerHTML = `
                <div class="text-center p-5">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-2">Memuat halaman...</p>
                </div>`; 
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Gagal memuat file: ${filename}.html. Pastikan file HTML ini ada di folder root.`);
            }
            const htmlContent = await response.text();
            contentContainer.innerHTML = htmlContent;

            // Panggil fungsi inisialisasi yang sesuai setelah konten dimuat
            if (pageName === 'surat_masuk') {
                initializeSuratMasuk();
            } else if (pageName === 'surat_keluar') {
                initializeSuratKeluar(); 
            } else if (pageName === 'tambah_surat') {
                initializeTambahSurat();
            }
            
        } catch (error) {
            console.error('Error memuat konten:', error);
            contentContainer.innerHTML = `<div class="alert alert-danger" role="alert">Kesalahan: ${error.message}</div>`;
        }
    }

    // 4. Event Listeners untuk Navigasi
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            const pageName = this.getAttribute('data-page');
            if (pageName && pageName !== '#') {
                window.location.hash = pageName;
                loadPage(pageName);
            }
            if (window.innerWidth < 768) {
                sidebar.classList.remove('toggled');
            }
        });
    });

    // 5. Inisialisasi Awal
    function handleInitialLoad() {
        const hash = window.location.hash.substring(1) || 'dashboard';
        
        const activeLink = document.querySelector(`[data-page="${hash}"]`); 
        
        if (activeLink) {
             navLinks.forEach(l => l.classList.remove('active'));
             activeLink.classList.add('active');
        }

        loadPage(hash);
    }
    
    handleInitialLoad();
});