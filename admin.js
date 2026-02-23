document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('admin-form');
    const saveButton = document.getElementById('save-button');
    let originalData = {};

    // =================================================================
    // UTILITY FUNCTIONS
    // =================================================================

    // Function to create a section for editable list (Hobi, Pendidikan, Kemampuan)
    const createListSection = (title, items, key) => {
        const section = document.createElement('section');
        section.className = 'section-card';
        
        let itemsHTML = items.map((item, index) => {
            const value = item.nama || item.institusi;
            return `
                <div class="flex items-center gap-2 mb-2" data-index="${index}">
                    <input type="text" class="form-input flex-grow" value="${value}">
                    <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 font-bold">&times;</button>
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
            btn.onclick = () => btn.parentElement.remove();
        });

        // Add event listener for add button
        section.querySelector(`#add-${key}`).onclick = () => {
            const listDiv = section.querySelector(`#${key}-list`);
            const newItem = document.createElement('div');
            newItem.className = 'flex items-center gap-2 mb-2';
            newItem.innerHTML = `
                <input type="text" class="form-input flex-grow" value="">
                <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 font-bold">&times;</button>
            `;
            newItem.querySelector('.remove-item-btn').onclick = () => newItem.remove();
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
    const createContactItemHtml = (jenis = '', nilai = '', url = '') => `
        <div class="contact-item border border-gray-700 p-4 rounded-lg mb-2">
            <label class="block text-sm font-medium text-gray-400">Jenis Kontak</label>
            <input type="text" class="form-input mb-2" placeholder="Email, Nomor HP, LinkedIn, dll." value="${jenis}">
            <label class="block text-sm font-medium text-gray-400">Nilai Kontak</label>
            <input type="text" class="form-input mb-2" placeholder="dafarialfian8@gmail.com, 08123..." value="${nilai}">
            <label class="block text-sm font-medium text-gray-400">URL (jika ada)</label>
            <input type="text" class="form-input mb-2" placeholder="mailto:email@example.com, https://wa.me/..." value="${url}">
            <button type="button" class="remove-item-btn text-red-500 hover:text-red-400 text-sm mt-2">Hapus Kontak</button>
        </div>
    `;

    const renderContacts = (contacts) => {
        const container = document.getElementById('kontak-list-admin');
        container.innerHTML = ''; // Clear existing
        contacts.forEach(contact => {
            const contactDiv = document.createElement('div');
            contactDiv.innerHTML = createContactItemHtml(contact.jenis, contact.nilai, contact.url);
            contactDiv.querySelector('.remove-item-btn').onclick = () => contactDiv.remove();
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
            dynamicListsContainer.appendChild(createListSection('Hobi', data.hobi, 'hobi'));
            dynamicListsContainer.appendChild(createListSection('Pendidikan', data.pendidikan, 'pendidikan'));
            dynamicListsContainer.appendChild(createListSection('Kemampuan', data.kemampuan, 'kemampuan'));
            
            // Populate projects
            renderProjects(data.proyek);
            document.getElementById('add-proyek').onclick = () => {
                 const container = document.getElementById('proyek-list');
                 const projectItem = document.createElement('div');
                 projectItem.className = 'border border-gray-700 p-4 rounded-lg';
                 projectItem.innerHTML = createContactItemHtml(); // Re-use contact item structure for projects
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
            hobi: Array.from(document.querySelectorAll('#hobi-list .form-input')).map((input, i) => ({
                nama: input.value,
                icon: originalData.hobi[i]?.icon || '' // Preserve icon
            })),
            pendidikan: Array.from(document.querySelectorAll('#pendidikan-list .form-input')).map(input => ({
                institusi: input.value
            })),
            kemampuan: Array.from(document.querySelectorAll('#kemampuan-list .form-input')).map((input, i) => ({
                nama: input.value,
                icon: originalData.kemampuan[i]?.icon || '' // Preserve icon
            })),
            proyek: Array.from(document.querySelectorAll('#proyek-list > div')).map(item => ({
                nama: item.querySelector('input:nth-of-type(1)').value, // 1st input is nama
                deskripsi: item.querySelector('textarea').value
            })),
            kontak: Array.from(document.querySelectorAll('#kontak-list-admin .contact-item')).map((item, i) => ({
                jenis: item.querySelector('input:nth-of-type(1)').value,
                nilai: item.querySelector('input:nth-of-type(2)').value,
                url: item.querySelector('input:nth-of-type(3)').value,
                icon: originalData.kontak[i]?.icon || '' // Preserve icon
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