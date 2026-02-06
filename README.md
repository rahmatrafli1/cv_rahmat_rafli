# CV Portfolio Website - Rahmat Rafli

Proyek website CV/Portfolio pribadi yang dibangun dengan teknologi modern dan di-deploy menggunakan Docker.

## 📋 Deskripsi

Website CV portfolio interaktif untuk menampilkan informasi profesional, pengalaman kerja, project portfolio, dan kontak.

## 🚀 Fitur

- ✅ Responsive Design (Mobile & Desktop)
- ✅ Profil & Biodata
- ✅ Pengalaman Kerja
- ✅ Portfolio Projects
- ✅ Skills & Teknologi
- ✅ Form Kontak
- ✅ Download CV (PDF)
- ✅ Dark/Light Mode
- ✅ Animasi Modern

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Framework:** [ReactJS]
- **Styling:** [Tailwind CSS/Bootstrap/SASS]
- **Deployment:** Docker
- **Server:** Nginx

## 🔧 Instalasi & Setup

### Prerequisites
- Docker
- Docker Compose
- Git

### Clone Repository
```bash
git clone https://github.com/rahmatrafli/cv_rahmat_rafli.git
cd rahmatrafli
```

### Menjalankan dengan Docker

```bash
# Build image
docker build -t rahmatrafli-cv .

# Run container
docker run -d -p 80:80 rahmatrafli-cv
```

### Atau menggunakan Docker Compose

```bash
docker-compose up -d
```

Website akan berjalan di: `http://localhost`

## 🐳 Docker Configuration

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 📝 Environment Variables

Buat file `.env` untuk konfigurasi:

```env
PORT=80
NODE_ENV=production
```

## 🌐 Deployment

### Deploy ke Production

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Update Website

```bash
git pull origin main
docker-compose down
docker-compose up -d --build
```

## 📸 Screenshots

[Tambahkan screenshot website Anda di sini]

## 🔗 Live Demo

[https://rahmatrafli.com](https://rahmatrafli.com)

## 📄 License

MIT License - © 2026 Rahmat Rafli

## 👤 Author

**Rahmat Rafli**
- GitHub: [@rahmatrafli](https://github.com/rahmatrafli)
- Email: contact@rahmatrafli.com

## 🤝 Contributing

Contributions, issues, dan feature requests sangat diterima!

---

⭐ Jangan lupa star repository ini jika bermanfaat!