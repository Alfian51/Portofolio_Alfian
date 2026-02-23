document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('app-container');

    const renderPortfolio = (data) => {
        let delay = 0;
        const createStaggeredElement = (html) => {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = html;
            const element = tempDiv.firstElementChild;
            element.classList.add('stagger-in');
            element.style.setProperty('--delay', `${delay}s`);
            delay += 0.1; // Increment delay for next element
            return element.outerHTML;
        };

        const createSectionTitle = (title) => `
            <h2 class="text-4xl font-extrabold mb-6 text-gradient text-center">${title}</h2>
        `;

        // Header Section
        const headerHTML = createStaggeredElement(`
            <header class="text-center my-16 p-6">
                <h1 class="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">${data.namaLengkap}</h1>
                <p class="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">${data.tentang}</p>
            </header>
        `);

        // Hobi Section
        const hobiHTML = createStaggeredElement(`
            <section class="mb-16 p-6 glass-card rounded-2xl">
                ${createSectionTitle('Hobi')}
                <div class="flex flex-wrap justify-center gap-4 mt-6">
                    ${data.hobi.map(item => `
                        <div class="glass-card flex items-center p-4 rounded-xl hover:border-emerald-400 cursor-default">
                            <span class="text-sky-400 mr-3">${item.icon || ''}</span>
                            <span class="font-semibold text-gray-100">${item.nama}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
        `);
        
        // Pendidikan Section
        const pendidikanHTML = createStaggeredElement(`
            <section class="mb-16 p-6 glass-card rounded-2xl">
                ${createSectionTitle('Pendidikan')}
                <ul class="space-y-4 mt-6">
                    ${data.pendidikan.map(item => `
                        <li class="glass-card p-4 rounded-xl font-semibold text-gray-100 hover:border-emerald-400 flex items-center gap-3">
                            <span class="text-sky-400">${item.icon || ''}</span>
                            <span>${item.institusi}</span>
                        </li>
                    `).join('')}
                </ul>
            </section>
        `);

        // Kemampuan Section (without icons, badge-like)
        const kemampuanHTML = createStaggeredElement(`
            <section class="mb-16 p-6 glass-card rounded-2xl">
                ${createSectionTitle('Kemampuan')}
                <div class="flex flex-wrap gap-3 mt-6">
                    ${data.kemampuan.map(item => `
                        <span class="glass-card text-gray-100 px-4 py-2 rounded-full text-sm font-medium border border-emerald-600/50 hover:bg-emerald-900/40 transition-colors duration-200 cursor-default">
                            ${item.nama}
                        </span>
                    `).join('')}
                </div>
            </section>
        `);

        // Proyek Section
        const proyekHTML = createStaggeredElement(`
            <section class="mb-16 p-6 glass-card rounded-2xl">
                ${createSectionTitle('Proyek')}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    ${data.proyek.map(p => `
                        <div class="glass-card p-6 rounded-xl flex flex-col hover:border-emerald-400">
                            <h3 class="text-xl font-bold text-white mb-2">${p.nama}</h3>
                            <p class="text-gray-300 text-sm flex-grow">${p.deskripsi}</p>
                        </div>
                    `).join('')}
                </div>
            </section>
        `);

        // Kontak Section
        const kontakHTML = createStaggeredElement(`
            <section class="mb-16 p-6 glass-card rounded-2xl">
                ${createSectionTitle('Kontak')}
                <div class="flex flex-wrap justify-center gap-4 mt-6">
                    ${data.kontak.map(c => `
                        <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="glass-card p-4 rounded-xl flex items-center gap-3 font-semibold text-gray-100 hover:border-emerald-400">
                            <span class="text-purple-400">${c.icon || ''}</span>
                            <span>${c.nilai}</span>
                        </a>
                    `).join('')}
                </div>
            </section>
        `);

        // Gabungkan semua bagian
        container.innerHTML = `
            ${headerHTML}
            <main class="mt-10">
                ${hobiHTML}
                ${pendidikanHTML}
                ${kemampuanHTML}
                ${proyekHTML}
                ${kontakHTML}
            </main>
        `;
    };

    // Fetch data and render portfolio
    fetch('/api/data')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            renderPortfolio(data);
        })
        .catch(error => {
            console.error('Error fetching portfolio data:', error);
            container.innerHTML = `<p class="text-center text-red-500 text-lg mt-20 stagger-in" style="--delay: 0s;">Gagal memuat data portofolio. Pastikan server berjalan.</p>`;
        });
});
