document.addEventListener('DOMContentLoaded', () => {
    // **********************************************
    // * DATA MOCKUP MIE GACOAN *
    // **********************************************
    let menuData = [
        { id: 1, nama: 'Mie Gacoan Level 3', harga: 11000, kategori: 'Mie' },
        { id: 2, nama: 'Es Genderuwo', harga: 7000, kategori: 'Minuman' },
        { id: 3, nama: 'Siomay', harga: 8000, kategori: 'Dimsum' },
    ];
    let pesananData = [
        { id: 101, noPesanan: 'P001', menu: 'Mie Gacoan Level 3', jumlah: 2, status: 'DIPROSES' },
        { id: 102, noPesanan: 'P002', menu: 'Es Genderuwo', jumlah: 4, status: 'SELESAI' },
    ];
    let pegawaiData = [
        { id: 201, nama: 'Siska Amelia', posisi: 'Kasir' },
        { id: 202, nama: 'Bambang Irawan', posisi: 'Koki' },
    ];
    
    let nextMenuId = 4;
    let nextPesananId = 103;
    let nextPegawaiId = 203;

    // Elemen DOM
    const sidebar = document.getElementById('sidebar');
    const contentSections = document.querySelectorAll('.content-section');
    const dataDropdown = document.getElementById('dataDropdown');
    const dataSubmenu = document.getElementById('dataSubmenu');
    const pesananMenuSelect = document.getElementById('pesananMenu');

    // --- FUNGSI HELPER ---

    // 1. Render data ke tabel (Aksi di paling kanan)
    const renderTable = (data, tableId, type) => {
        const tableBody = document.querySelector(`#${tableId} tbody`);
        tableBody.innerHTML = '';
        
        data.forEach(item => {
            const row = tableBody.insertRow();
            let rowContent = '';
            
            if (type === 'menu') {
                rowContent = `
                    <td>${item.nama}</td>
                    <td>${item.kategori}</td>
                    <td>Rp ${item.harga.toLocaleString('id-ID')}</td>
                `;
            } else if (type === 'pesanan') {
                // Menambahkan badge untuk status
                const statusClass = item.status === 'DIPROSES' ? 'status-proses' : 'status-selesai';
                rowContent = `
                    <td>${item.noPesanan}</td>
                    <td>${item.menu}</td>
                    <td>${item.jumlah}</td>
                    <td><span class="${statusClass}">${item.status}</span></td>
                `;
            } else if (type === 'pegawai') {
                rowContent = `
                    <td>${item.nama}</td>
                    <td>${item.posisi}</td>
                `;
            }
            
            // Mencetak tombol Edit dan Hapus sebagai <td> terakhir (paling kanan)
            row.innerHTML = rowContent + `
                <td class="action-buttons">
                    <button class="btn-edit" data-id="${item.id}" data-type="${type}"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn-delete" data-id="${item.id}" data-type="${type}"><i class="fas fa-trash"></i> Hapus</button>
                </td>
            `;
        });
        
        // Tambahkan style untuk status (hanya di JS karena ini demo sederhana)
        document.head.insertAdjacentHTML("beforeend", `
            <style>
                .status-proses { background-color: #f39c12; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; }
                .status-selesai { background-color: #2ecc71; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; }
            </style>
        `);
    };
    
    // 2. Update Statistik Beranda
    const updateStats = () => {
        document.getElementById('totalMenu').textContent = menuData.length;
        document.getElementById('totalPesanan').textContent = pesananData.length;
        document.getElementById('totalPegawai').textContent = pegawaiData.length;
    };
    
    // 3. Isi dropdown Menu (di form pesanan)
    const fillMenuDropdown = () => {
        pesananMenuSelect.innerHTML = '<option value="" disabled selected>Pilih Menu</option>'; 
        menuData.forEach(menu => {
            const option = document.createElement('option');
            option.value = menu.nama;
            option.textContent = `${menu.nama} (Rp ${menu.harga.toLocaleString('id-ID')})`;
            pesananMenuSelect.appendChild(option);
        });
    };

    // --- INISIALISASI & NAVIGASI ---
    fillMenuDropdown();
    renderTable(menuData, 'menuTable', 'menu');
    renderTable(pesananData, 'pesananTable', 'pesanan');
    renderTable(pegawaiData, 'pegawaiTable', 'pegawai');
    updateStats();

    // Logika Sidebar Toggle/Dropdown
    document.getElementById('sidebarToggle').addEventListener('click', () => { sidebar.classList.toggle('open'); });
    dataDropdown.addEventListener('click', (e) => {
        e.preventDefault();
        dataSubmenu.classList.toggle('show');
    });
    document.querySelectorAll('.nav-item, .submenu-item').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.classList.contains('dropdown-toggle')) return;
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            document.querySelectorAll('.submenu-item').forEach(i => i.classList.remove('active'));
            link.classList.add('active');
            if (link.classList.contains('submenu-item')) { dataDropdown.classList.add('active'); }
            const targetId = link.getAttribute('data-target') + 'Content';
            contentSections.forEach(section => section.classList.add('hidden'));
            document.getElementById(targetId).classList.remove('hidden');
        });
    });

    // --- INPUT DATA ---
    
    // Menu
    document.getElementById('menuForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = document.getElementById('menuNama').value.trim();
        const harga = parseInt(document.getElementById('menuHarga').value);
        const kategori = document.getElementById('menuKategori').value;
        
        if (nama && harga && kategori) {
            menuData.push({ id: nextMenuId++, nama, harga, kategori });
            renderTable(menuData, 'menuTable', 'menu');
            updateStats();
            fillMenuDropdown(); 
            e.target.reset();
        }
    });

    // Pesanan
    document.getElementById('pesananForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const menu = document.getElementById('pesananMenu').value;
        const jumlah = parseInt(document.getElementById('pesananJumlah').value);
        
        if (menu && jumlah) {
            pesananData.push({ 
                id: nextPesananId++, 
                noPesanan: 'P' + String(nextPesananId - 1).padStart(3, '0'), 
                menu, 
                jumlah, 
                status: 'DIPROSES' 
            });
            renderTable(pesananData, 'pesananTable', 'pesanan');
            updateStats();
            e.target.reset();
        }
    });
    
    // Pegawai
    document.getElementById('pegawaiForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = document.getElementById('pegawaiNama').value.trim();
        const posisi = document.getElementById('pegawaiPosisi').value;
        
        if (nama && posisi) {
            pegawaiData.push({ id: nextPegawaiId++, nama, posisi });
            renderTable(pegawaiData, 'pegawaiTable', 'pegawai');
            updateStats();
            e.target.reset();
        }
    });


    // --- AKSI EDIT dan HAPUS (Logic) ---

    document.querySelectorAll('.data-table tbody').forEach(tbody => {
        tbody.addEventListener('click', (e) => {
            const target = e.target.closest('button');
            if (!target) return;

            const id = parseInt(target.getAttribute('data-id'));
            const type = target.getAttribute('data-type');
            
            let dataArray, tableId;

            if (type === 'menu') { dataArray = menuData; tableId = 'menuTable'; }
            else if (type === 'pesanan') { dataArray = pesananData; tableId = 'pesananTable'; }
            else if (type === 'pegawai') { dataArray = pegawaiData; tableId = 'pegawaiTable'; }
            
            const itemIndex = dataArray.findIndex(item => item.id === id);
            if (itemIndex === -1) return;

            if (target.classList.contains('btn-delete')) {
                // Hapus (Delete)
                if (confirm(`Yakin hapus data ${type} ID ${id}?`)) {
                    dataArray.splice(itemIndex, 1);
                    renderTable(dataArray, tableId, type);
                    updateStats();
                    if (type === 'menu') fillMenuDropdown(); 
                    alert(`Data ${type} berhasil dihapus.`);
                }
                
            } else if (target.classList.contains('btn-edit')) {
                // Edit (Update)
                const currentItem = dataArray[itemIndex];
                let isUpdated = false;

                if (type === 'menu') {
                    let newNama = prompt(`Edit Nama Menu:`, currentItem.nama);
                    if (newNama !== null) {
                        let newHarga = prompt(`Edit Harga (Rp):`, currentItem.harga);
                        if (newHarga !== null) {
                            dataArray[itemIndex].nama = newNama.trim();
                            dataArray[itemIndex].harga = parseInt(newHarga);
                            isUpdated = true;
                        }
                    }
                } else if (type === 'pesanan') {
                    // Hanya memungkinkan edit status
                    let newStatus = prompt(`Ubah Status (DIPROSES/SELESAI):`, currentItem.status);
                    if (newStatus !== null) {
                        newStatus = newStatus.toUpperCase();
                        if (newStatus === 'DIPROSES' || newStatus === 'SELESAI') {
                            dataArray[itemIndex].status = newStatus;
                            isUpdated = true;
                        } else {
                            alert('Status tidak valid. Gunakan DIPROSES atau SELESAI.');
                        }
                    }
                } else if (type === 'pegawai') {
                    let newNama = prompt(`Edit Nama Pegawai:`, currentItem.nama);
                    if (newNama !== null) {
                        let newPosisi = prompt(`Edit Posisi:`, currentItem.posisi);
                        if (newPosisi !== null) {
                            dataArray[itemIndex].nama = newNama.trim();
                            dataArray[itemIndex].posisi = newPosisi.trim();
                            isUpdated = true;
                        }
                    }
                }
                
                if (isUpdated) {
                    renderTable(dataArray, tableId, type);
                    alert(`Data ${type} ID ${id} berhasil diupdate.`);
                }
            }
        });
    });
});