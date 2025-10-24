// **BURAYA KENDİ GERÇEK LİNKLERİNİZİ YAZIN**
const USAGE_GUIDE_LINK = "https://orneklink.com/tum-dillerin-klavuzu"; 

// 1. Galeri Görselleri Verisi
// Görsel isimlerini ve alt metinlerini kontrol edin.
const galleryItems = [
    { src: "IMG-20250330-WA0023.jpg", alt: "Manzara Önünde" },
    { src: "Polish_20240621_185458149.jpg", alt: "Deniz Kenarı" },
    { src: "IMG_20240620_134630.jpg", alt: "Parkta Dinlenme" },
    { src: "IMG_20240417_223233_045.jpg", alt: "Okuma Anı" }
];

// 2. Linkler Verisi
const linksData = [
    { title: "💻 Önerilen Bilgisayarlar", links: [
        { text: "Casper Nirvana S100 - Trendyol", href: "https://www.trendyol.com/casper-nirvana-s100-ornek-link" },
        { text: "Monster Notebook - Trendyol", href: "https://www.trendyol.com/monster-notebook-ornek-link" },
        { text: "ASUS Laptop - Trendyol", href: "https://www.trendyol.com/asus-laptop-ornek-link" },
        { text: "Lenovo Laptop - Trendyol", href: "https://www.trendyol.com/lenovo-laptop-ornek-link" }
    ]},
    { title: "📚 Eğitim ve Programlama Kaynakları", links: [
        { text: "YouTube'da Python Programlama", href: "https://www.youtube.com/user/python-programlama-kanali-linki" },
        { text: "W3Schools Web Geliştirme Kaynağı", href: "https://www.w3schools.com/" }
    ]}
];

document.addEventListener('DOMContentLoaded', () => {
    
    // Ana linkin URL'sini ayarlama
    document.getElementById('main-link').href = USAGE_GUIDE_LINK;
    
    // --- 1. Galeri Oluşturma ve JavaScript ile Tıklama İşlevi Ekleme ---
    const galleryContainer = document.getElementById('gallery-container');
    
    galleryItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        
        // Tıklama işlevi: Galeri öğesine tıklandığında kılavuz sayfasına yönlendirir.
        div.onclick = () => window.open(USAGE_GUIDE_LINK, '_blank');
        
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.alt;
        
        div.appendChild(img);
        galleryContainer.appendChild(div);
    });

    // --- 2. Linkleri Dinamik Olarak Oluşturma ---
    const linksContainer = document.getElementById('links-container');

    linksData.forEach(section => {
        const h2 = document.createElement('h2');
        h2.textContent = section.title;
        linksContainer.appendChild(h2);

        section.links.forEach(link => {
            const a = document.createElement('a');
            a.className = 'button-link';
            a.href = link.href;
            a.textContent = link.text;
            a.target = '_blank'; // Yeni sekmede açar
            linksContainer.appendChild(a);
        });
        
        // Bölümler arasına ayırıcı ekleme
        linksContainer.appendChild(document.createElement('hr')); 
    });
    
    // Son ayırıcıyı kaldırma
    if (linksContainer.lastElementChild.tagName === 'HR') {
        linksContainer.removeChild(linksContainer.lastElementChild);
    }
});

        