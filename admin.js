document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('admin-form');
    const saveButton = document.getElementById('save-button');
    let originalData = {};

    // =================================================================
    // ICON OPTIONS
    // Minimal 8 ikon berbeda dari Heroicons
    // =================================================================
    const iconOptions = [
        { name: "Tanpa Ikon", svg: "" },
        { name: "User", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>` },
        { name: "Academic Cap", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 0 0-.491 6.347A48.627 48.627 0 0 1 12 20.904a48.627 48.627 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.905 59.905 0 0 1 12 3.493a59.905 59.905 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>` },
        { name: "Briefcase", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.158V18a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-3.842M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 12h.008v.008h-.008V12Zm-12 0h.008v.008h-.008V12Zm4.243 0H12v.008h-.008V12Z" /></svg>` },
        { name: "Code", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></svg>` },
        { name: "Game Controller", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l1.5-1.5 1.5 1.5 1.5-1.5 1.5 1.5L9.75 14.25ZM21.75 15.75l-1.5-1.5-1.5 1.5-1.5-1.5-1.5 1.5L14.25 14.25ZM13.5 7.5h.008v.008h-.008V7.5Zm-.008 3.75H13.5v.008h-.008V11.25Zm4.875-6a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0ZM12 1.5a5.25 5.25 0 0 0-5.25 5.25v7.5a5.25 5.25 0 0 0 10.5 0v-7.5A5.25 5.25 0 0 0 12 1.5Z" /></svg>` },
        { name: "Soccer Ball", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width=\"1.5\" stroke=\"currentColor\" class=\"w-6 h-6\"><path d=\"M12.25 2.25a.75.75 0 0 0-1.5 0v2.336a49.16 49.16 0 0 0-5.12 1.033.75.75 0 0 0-.498.81.75.75 0 0 0 .81.498A47.65 47.65 0 0 1 12 6.75a47.65 47.65 0 0 1 5.558.177.75.75 0 0 0 .81-.498.75.75 0 0 0-.498-.81A49.16 49.16 0 0 0 12.25 4.586V2.25Z\"><path clip-rule=\"evenodd\" d=\"M15.28 9.03a.75.75 0 0 1 .398 1.282A30.203 30.203 0 0 1 12 11.25a30.203 30.203 0 0 1-3.678-.938.75.75 0 1 1 .796-1.372A28.701 28.701 0 0 0 12 10.5a28.7 28.7 0 0 0 3.28-.22.75.75 0 0 1 1.282.398ZM12 12.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z\" fill-rule=\"evenodd\"/><path d=\"M13.75 21.75a.75.75 0 0 0 1.5 0V19.55a49.162 49.162 0 0 0 5.12-1.033.75.75 0 0 0 .498-.81.75.75 0 0 0-.81-.498A47.653 47.653 0 0 1 12 17.25a47.653 47.653 0 0 1-7.558-.177.75.75 0 0 0-.81.498.75.75 0 0 0 .498.81A49.161 49.161 0 0 0 8.75 19.55v2.2Z\"></svg>` },
        { name: "Envelope", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>` },
        { name: "Phone", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6.75Z" /></svg>` },
        { name: "Globe Alt", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21.75c-1.35.0-2.6-.262-3.8-.75C4.265 20.373 2.5 17.587 2.5 14.25c0-4.008 2.37-7.247 5.75-8.25M12 21.75c1.35.0 2.6-.262 3.8-.75C19.735 20.373 21.5 17.587 21.5 14.25c0-4.008-2.37-7.247-5.75-8.25M12 21.75c-1.35.0-2.6-.262-3.8-.75C4.265 20.373 2.5 17.587 2.5 14.25c0-4.008 2.37-7.247 5.75-8.25M12 2.25c-1.35.0-2.6.262-3.8.75C4.265 3.627 2.5 6.413 2.5 9.75c0 4.008 2.37 7.247 5.75 8.25m-6.5-11.25h13m-6.5 4.5h.008v.008h-.008V12Zm4.5-4.5h.008v.008h-.008V7.5Zm-4.5 4.5h.008v.008h-.008V12Zm4.5-4.5h.008v.008h-.008V7.5Z" /></svg>` },
        { name: "Sparkles", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM18.259 17.285L18 18.25l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 15l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 11.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 15l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" /></svg>` },
        { name: "Computer Desktop", svg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21m6-3.75v1.007a3 3 0 0 1-.879 2.122L10.5 21m0 0V.375M15 12H9m12 0a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v3Z" /></svg>` }
    ];

    const generateIconSelectHtml = (currentSvg = "") => {
        let optionsHtml = iconOptions.map(icon => {
            const isSelected = icon.svg === currentSvg ? 'selected' : '';
            return `<option value="${encodeURIComponent(icon.svg)}" ${isSelected}>${icon.name}</option>`;
        }).join('');
        return `
            <label class="block text-sm font-medium text-gray-400 mt-2">Ikon</label>
            <select class="form-input icon-select">${optionsHtml}</select>
            <div class="icon-preview mt-1 mb-2">${currentSvg || 'Tidak ada ikon terpilih'}</div>
        `;
    };

    // =================================================================
    // UTILITY FUNCTIONS
    // =================================================================

    // Function to create a section for editable list (Hobi, Pendidikan, Kemampuan)
    const createListSection = (title, items, key, includeIcon = false) => {
        const section = document.createElement('section');
        section.className = 'section-card';
        
        let itemsHTML = items.map((item, index) => {
            const value = item.nama || item.institusi;
            const iconSelect = includeIcon ? generateIconSelectHtml(item.icon) : '';
            return `
                <div class="flex flex-col gap-1 mb-4 p-2 border border-gray-700 rounded-md">
                    <label class="block text-sm font-medium text-gray-400">${title === 'Pendidikan' ? 'Institusi' : 'Nama Item'}</label>
                    <input type="text" class="form-input flex-grow" value="${value}">
                    ${iconSelect}
                    <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 font-bold self-start mt-2">&times; Hapus</button>
                </div>
            `;
        }).join('');

        section.innerHTML = `
            <h2 class="text-xl font-semibold text-white mb-4">${title}</h2>
            <div id="${key}-list">${itemsHTML}</div>
            <button type="button" id="add-${key}" class="mt-2 bg-blue-600 hover:bg-blue-700 text-white text-sm py-1 px-3 rounded-lg">+ Tambah ${title}</button>
        `;

        // Add event listeners for remove buttons
        section.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.onclick = () => btn.closest('div.flex-col').remove(); // Find the parent item div
        });

        // Add event listener for icon preview updates
        section.querySelectorAll('.icon-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const previewDiv = e.target.nextElementSibling;
                previewDiv.innerHTML = decodeURIComponent(e.target.value) || 'Tidak ada ikon terpilih';
            });
        });

        // Add event listener for add button
        section.querySelector(`#add-${key}`).onclick = () => {
            const listDiv = section.querySelector(`#${key}-list`);
            const newItem = document.createElement('div');
            newItem.className = 'flex flex-col gap-1 mb-4 p-2 border border-gray-700 rounded-md';
            const iconSelect = includeIcon ? generateIconSelectHtml() : '';
            newItem.innerHTML = `
                <label class="block text-sm font-medium text-gray-400">${title === 'Pendidikan' ? 'Institusi' : 'Nama Item'}</label>
                <input type="text" class="form-input flex-grow" value="">
                ${iconSelect}
                <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 font-bold self-start mt-2">&times; Hapus</button>
            `;
            newItem.querySelector('.remove-item-btn').onclick = () => newItem.remove();
            if (includeIcon) {
                newItem.querySelector('.icon-select').addEventListener('change', (e) => {
                    const previewDiv = e.target.nextElementSibling;
                    previewDiv.innerHTML = decodeURIComponent(e.target.value) || 'Tidak ada ikon terpilih';
                });
            }
            listDiv.appendChild(newItem);
        };
        
        return section;
    };
    
    // Function to render project list
    const renderProjects = (projects) => {
        const container = document.getElementById('proyek-list');
        container.innerHTML = ''; // Clear existing
        projects.forEach((project, index) => {
            const projectItem = document.createElement('div');
            projectItem.className = 'border border-gray-700 p-4 rounded-lg';
            projectItem.innerHTML = `
                <input type="text" class="form-input mb-2" placeholder="Nama Proyek" value="${project.nama}">
                <textarea class="form-input form-textarea" placeholder="Deskripsi Proyek">${project.deskripsi}</textarea>
                <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 text-sm mt-2">Hapus Proyek</button>
            `;
            projectItem.querySelector('.remove-item-btn').onclick = () => projectItem.remove();
            container.appendChild(projectItem);
        });
    };

    // Function to render contact list for admin panel
    const createContactItemHtml = (contact = {}) => {
        const iconSelect = generateIconSelectHtml(contact.icon);
        return `
        <div class="contact-item border border-gray-700 p-4 rounded-lg mb-2">
            <label class="block text-sm font-medium text-gray-400">Jenis Kontak</label>
            <input type="text" class="form-input mb-2" placeholder="Email, Nomor HP, LinkedIn, dll." value="${contact.jenis || ''}">
            <label class="block text-sm font-medium text-gray-400">Nilai Kontak</label>
            <input type="text" class="form-input mb-2" placeholder="dafarialfian8@gmail.com, 08123..." value="${contact.nilai || ''}">
            <label class="block text-sm font-medium text-gray-400">URL (jika ada)</label>
            <input type="text" class="form-input mb-2" placeholder="mailto:email@example.com, https://wa.me/..." value="${contact.url || ''}">
            ${iconSelect}
            <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 text-sm mt-2">Hapus Kontak</button>
        </div>
    `;
    };

    const renderContacts = (contacts) => {
        const container = document.getElementById('kontak-list-admin');
        container.innerHTML = ''; // Clear existing
        contacts.forEach(contact => {
            const contactDiv = document.createElement('div');
            contactDiv.innerHTML = createContactItemHtml(contact);
            contactDiv.querySelector('.remove-item-btn').onclick = () => contactDiv.remove();
            contactDiv.querySelector('.icon-select').addEventListener('change', (e) => {
                const previewDiv = e.target.nextElementSibling;
                previewDiv.innerHTML = decodeURIComponent(e.target.value) || 'Tidak ada ikon terpilih';
            });
            container.appendChild(contactDiv);
        });
    };

    // =================================================================
    // INITIAL DATA LOAD
    // =================================================================

    fetch('/api/data')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            originalData = data; // Save original data to preserve icons etc.

            // Populate static fields
            document.getElementById('namaLengkap').value = data.namaLengkap;
            document.getElementById('tentang').value = data.tentang;

            // Populate dynamic lists
            const dynamicListsContainer = document.getElementById('dynamic-lists');
            dynamicListsContainer.appendChild(createListSection('Hobi', data.hobi, 'hobi', true)); // Include icon for Hobi
            dynamicListsContainer.appendChild(createListSection('Pendidikan', data.pendidikan, 'pendidikan', true)); // Include icon for Pendidikan
            dynamicListsContainer.appendChild(createListSection('Kemampuan', data.kemampuan, 'kemampuan', true)); // Include icon for Kemampuan
            
            // Populate projects
            renderProjects(data.proyek);
            document.getElementById('add-proyek').onclick = () => {
                 const container = document.getElementById('proyek-list');
                 const projectItem = document.createElement('div');
                 projectItem.className = 'border border-gray-700 p-4 rounded-lg';
                 projectItem.innerHTML = `
                    <input type="text" class="form-input mb-2" placeholder="Nama Proyek" value="">
                    <textarea class="form-input form-textarea" placeholder="Deskripsi Proyek"></textarea>
                    <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 text-sm mt-2">Hapus Proyek</button>
                 `;
                 projectItem.querySelector('.remove-item-btn').onclick = () => projectItem.remove();
                 container.appendChild(projectItem);
            };

            // Populate contacts
            renderContacts(data.kontak);
            document.getElementById('add-kontak').onclick = () => {
                const container = document.getElementById('kontak-list-admin');
                const contactDiv = document.createElement('div');
                contactDiv.innerHTML = createContactItemHtml();
                contactDiv.querySelector('.remove-item-btn').onclick = () => contactDiv.remove();
                contactDiv.querySelector('.icon-select').addEventListener('change', (e) => {
                    const previewDiv = e.target.nextElementSibling;
                    previewDiv.innerHTML = decodeURIComponent(e.target.value) || 'Tidak ada ikon terpilih';
                });
                container.appendChild(contactDiv);
            };

        })
        .catch(error => {
            console.error('Error fetching data:', error);
            document.body.innerHTML = '<p class="text-red-500 text-center mt-10">Gagal memuat data. Pastikan server berjalan dan file data.json ada.</p>';
        });


    // =================================================================
    // FORM SUBMISSION
    // =================================================================
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveButton.textContent = 'Menyimpan...';
        saveButton.disabled = true;

        // Collect data from the form
        const newData = {
            ...originalData, // Start with original to keep icons from data.json
            namaLengkap: document.getElementById('namaLengkap').value,
            tentang: document.getElementById('tentang').value,
            hobi: Array.from(document.querySelectorAll('#hobi-list > div.flex-col')).map((item, i) => ({
                nama: item.querySelector('input[type="text"]').value,
                icon: decodeURIComponent(item.querySelector('.icon-select')?.value || '')
            })),
            pendidikan: Array.from(document.querySelectorAll('#pendidikan-list > div.flex-col')).map((item, i) => ({
                institusi: item.querySelector('input[type="text"]').value,
                icon: decodeURIComponent(item.querySelector('.icon-select')?.value || '')
            })),
            kemampuan: Array.from(document.querySelectorAll('#kemampuan-list > div.flex-col')).map((item, i) => ({
                nama: item.querySelector('input[type="text"]').value,
                icon: decodeURIComponent(item.querySelector('.icon-select')?.value || '')
            })),
            proyek: Array.from(document.querySelectorAll('#proyek-list > div')).map(item => ({
                nama: item.querySelector('input:nth-of-type(1)').value, // 1st input is nama
                deskripsi: item.querySelector('textarea').value
            })),
            kontak: Array.from(document.querySelectorAll('#kontak-list-admin .contact-item')).map((item, i) => ({
                jenis: item.querySelector('input:nth-of-type(1)').value,
                nilai: item.querySelector('input:nth-of-type(2)').value,
                url: item.querySelector('input:nth-of-type(3)').value,
                icon: decodeURIComponent(item.querySelector('.icon-select')?.value || '')
            }))
        };

        // Send data to the server
        fetch('/api/data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newData)
        })
        .then(response => {
            if (!response.ok) throw new Error('Server error');
            return response.json();
        })
        .then(result => {
            console.log('Save result:', result);
            saveButton.textContent = 'Berhasil Disimpan!';
            saveButton.classList.remove('bg-green-600', 'hover:bg-green-700');
            saveButton.classList.add('bg-blue-500');
            
            // Revert button state after a delay
            setTimeout(() => {
                saveButton.textContent = 'Simpan Perubahan';
                saveButton.disabled = false;
                saveButton.classList.remove('bg-blue-500');
                saveButton.classList.add('bg-green-600', 'hover:bg-green-700');
                originalData = newData; // Update original data for next edit
            }, 2000);
        })
        .catch(error => {
            console.error('Error saving data:', error);
            saveButton.textContent = 'Gagal Menyimpan!';
             setTimeout(() => {
                saveButton.textContent = 'Simpan Perubahan';
                saveButton.disabled = false;
            }, 2000);
        });
    });
});
