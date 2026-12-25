const keywordInput = document.getElementById('keyword');
const listContainer = document.getElementById('article-list');
const paginationContainer = document.getElementById('pagination');
const statusElement = document.getElementById('status');

let currentPage = 1;
let debounceTimer = null;

async function loadArticles(page = 1) {
    currentPage = page;
    const keyword = keywordInput.value.trim();
    statusElement.textContent = 'Memuat data...';

    const params = new URLSearchParams({
        q: keyword,
        page: String(currentPage)
    });

    try {
        const response = await fetch(`/lab10_php_oop/api/artikel-list.php?${params}`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();
        if (!result.success) {
            throw new Error(result.message || 'Permintaan gagal');
        }

        renderArticles(result.data);
        renderPagination(result.pagination);
        statusElement.textContent = `${result.pagination.total} data ditemukan.`;
    } catch (error) {
        listContainer.textContent = 'Data gagal dimuat.';
        paginationContainer.replaceChildren();
        statusElement.textContent = 'Terjadi kesalahan saat mengambil data.';
        console.error(error);
    }
}

function renderArticles(items) {
    listContainer.replaceChildren();

    if (items.length === 0) {
        listContainer.textContent = 'Data tidak ditemukan.';
        return;
    }

    const table = document.createElement('table');
    table.border = '1';
    table.cellPadding = '6';
    table.cellSpacing = '0';

    const headRow = table.createTHead().insertRow();
    ['ID', 'Judul', 'Kategori', 'Status', 'Tag', 'Isi', 'Aksi'].forEach((text) => {
        const th = document.createElement('th');
        th.textContent = text;
        headRow.append(th);
    });

    const body = table.createTBody();
    items.forEach((item) => {
        const row = body.insertRow();

        // textContent mencegah data dari server diperlakukan sebagai HTML.
        [item.id, item.judul, item.kategori, item.status, item.tag, item.isi].forEach((value) => {
            row.insertCell().textContent = value;
        });

        const ubah = document.createElement('a');
        ubah.href = `/lab10_php_oop/artikel/ubah?id=${Number(item.id)}`;
        ubah.textContent = 'Ubah';

        const hapus = document.createElement('a');
        hapus.href = `/lab10_php_oop/artikel/hapus?id=${Number(item.id)}`;
        hapus.textContent = 'Hapus';
        hapus.addEventListener('click', (event) => {
            if (!confirm('Yakin ingin menghapus artikel ini?')) {
                event.preventDefault();
            }
        });

        row.insertCell().append(ubah, ' | ', hapus);
    });

    listContainer.append(table);
}

function renderPagination(info) {
    paginationContainer.replaceChildren();
    if (info.total_pages <= 1) return;

    const prev = document.createElement('button');
    prev.textContent = 'Sebelumnya';
    prev.disabled = info.current_page <= 1;
    prev.addEventListener('click', () => loadArticles(info.current_page - 1));
    paginationContainer.append(prev);

    const label = document.createElement('span');
    label.textContent = ` Halaman ${info.current_page} dari ${info.total_pages} `;
    paginationContainer.append(label);

    const next = document.createElement('button');
    next.textContent = 'Berikutnya';
    next.disabled = info.current_page >= info.total_pages;
    next.addEventListener('click', () => loadArticles(info.current_page + 1));
    paginationContainer.append(next);
}

keywordInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        loadArticles(1); // Kata kunci baru selalu dimulai dari halaman pertama.
    }, 350);
});

// Muat data awal.
loadArticles(1);
