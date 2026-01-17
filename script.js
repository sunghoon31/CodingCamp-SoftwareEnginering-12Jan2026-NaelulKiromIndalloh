const cv = {
    photo: "foto/profile.jpg",
    name: "Naelul Kirom Indalloh",
    title: "Mahasiswa Sistem Informasi",
    location: "Cileunyi, Bandung",
    email: "naelulkirom@gmail.com",
    whatsapp: "0895328620093",
    profile:
        "Individu yang bertanggung jawab, mudah beradaptasi, dan terbiasa bekerja dengan rapi serta terstruktur. Mampu bekerja secara mandiri maupun dalam tim dan siap belajar hal baru.",
    skills: [
        "HTML, CSS, JavaScript, PHP (Dasar)",
        "Administrasi Online Shop",
        "Pengelolaan data sederhana",
        "Penggunaan komputer & aplikasi perkantoran",
        "Memasak",
        "Adaptasi cepat terhadap lingkungan kerja"
    ],
    experience: [
        "Karyawan Toko – melayani pelanggan, mengatur barang, dan menjaga kerapihan toko",
        "Admin Online Shop – mengelola produk, stok, pesanan, dan komunikasi pelanggan",
        "Juru Masak Warung – menyiapkan makanan dan menjaga kebersihan dapur"
    ],
    languages: [
        "Bahasa Indonesia",
        "Bahasa Sunda",
        "Bahasa Inggris (Dasar – Menengah)"
    ]
};

// BASIC INFO
document.getElementById("profilePhoto").src = cv.photo;
document.getElementById("name").textContent = cv.name;
document.getElementById("title").textContent = cv.title;
document.getElementById("location").textContent = cv.location;

// CONTACT
document.getElementById("email").textContent = "Email : " + cv.email;
document.getElementById("whatsapp").textContent = "WhatsApp : " + cv.whatsapp;

// PROFILE
document.getElementById("profile").textContent = cv.profile;

// LISTS
cv.skills.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    document.getElementById("skills").appendChild(li);
});

cv.experience.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    document.getElementById("experience").appendChild(li);
});

cv.languages.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    document.getElementById("languages").appendChild(li);
});
