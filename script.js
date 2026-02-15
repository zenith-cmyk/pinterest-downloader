// Menambahkan event listener ke tombol saat halaman dimuat
document.getElementById('submitBtn').addEventListener('click', downloadContent);

async function downloadContent() {
    // Definisi Element DOM
    const urlInput = document.getElementById('urlInput').value;
    const btn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const loader = document.getElementById('loader');
    const resultArea = document.getElementById('result-area');
    const videoPreview = document.getElementById('videoPreview');
    const imagePreview = document.getElementById('imagePreview');
    const downloadLink = document.getElementById('downloadLink');
    const errorMsg = document.getElementById('errorMsg');

    // 1. Validasi Input Dasar
    if (!urlInput || !urlInput.includes('pinterest.com')) {
        showError("Mohon masukkan link Pinterest yang valid.");
        return;
    }

    // 2. Set State Loading (UI menjadi sibuk)
    btn.disabled = true;
    btnText.style.display = 'none';
    loader.style.display = 'block';
    resultArea.style.display = 'none';
    errorMsg.style.display = 'none';

    try {
        // ==========================================
        // KONFIGURASI API (WAJIB DIISI)
        // ==========================================
        // Masukkan API Key RapidAPI Anda di sini. 
        // Anda bisa mendapatkannya di: https://rapidapi.com/
        const rapidApiKey = '80290f8098msha0efa7feccf5d53p1d2c95jsn0b2b08eef6db'; 
        const rapidApiHost = 'pinterest-video-and-image-downloader.p.rapidapi.com';

        const url = `https://${rapidApiHost}/pinterest?url=${encodeURIComponent(urlInput)}`;
        
        const options = {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': rapidApiKey,
                'X-RapidAPI-Host': rapidApiHost
            }
        };

        // Mengirim Request ke API
        const response = await fetch(url, options);
        
        if (!response.ok) throw new Error("Gagal terhubung ke API");
        
        const data = await response.json();

        // 3. Memproses Hasil Data
        if (data && data.success) {
            const mediaUrl = data.data.url; 
            const isVideo = data.data.is_video;

            // Reset tampilan preview
            videoPreview.style.display = 'none';
            imagePreview.style.display = 'none';
            videoPreview.src = "";
            imagePreview.src = "";

            if (isVideo) {
                videoPreview.src = mediaUrl;
                videoPreview.style.display = 'block';
            } else {
                imagePreview.src = mediaUrl;
                imagePreview.style.display = 'block';
            }

            // Set link tombol download
            downloadLink.href = mediaUrl;
            resultArea.style.display = 'block';
        } else {
            throw new Error("Gagal mengambil media. Pastikan link publik.");
        }

    } catch (error) {
        console.error(error);
        showError("Terjadi kesalahan atau API Key belum valid.");
    } finally {
        // Reset State Tombol
        btn.disabled = false;
        btnText.style.display = 'inline';
        loader.style.display = 'none';
    }
}

// Fungsi Bantuan untuk Menampilkan Error
function showError(msg) {
    const errorDiv = document.getElementById('errorMsg');
    errorDiv.innerText = msg;
    errorDiv.style.display = 'block';
}
