# Admin Setup Guide

## Cara Setup Akun Admin Otomatis

### Persyaratan
- `.env.local` harus berisi:
  - `VITE_SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY` (service role key dari Supabase dashboard)

### Langkah 1: Dapatkan Service Role Key
1. Buka [Supabase Dashboard](https://app.supabase.com)
2. Pilih project Anda
3. Masuk ke **Settings → API**
4. Copy **Service Role** key (yang dimulai dengan `eyJ...`)
5. ⚠️ JANGAN COMMIT key ini! Hanya gunakan di `.env.local`

### Langkah 2: Setup `.env.local`
Buat file `.env.local` di root project dengan isi:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Langkah 3: Jalankan Seed Script
```bash
npm run seed:admin
```

### Output Sukses
```
🚀 Seeding admin user...
🔄 Creating admin user: admin@gmail.com
✅ User created: uuid-here
✅ Admin role set for admin@gmail.com

✨ Admin setup complete!
📧 Email: admin@gmail.com
🔑 Password: admin123456

⚠️  IMPORTANT: Change the password after first login!
Login at: http://localhost:5173/auth (or your app URL)
```

## Login ke Admin Dashboard

1. Buka aplikasi Anda (dev: `http://localhost:5173` atau live: domain Anda)
2. Klik tombol **Auth / Login**
3. Login dengan:
   - **Email:** `admin@gmail.com`
   - **Password:** `admin123456`
4. Jika login berhasil, redirect ke home
5. Akses dashboard admin: `/admin`

## Menu Admin Dashboard

### 📦 Produk
- Tambah produk baru
- Edit produk
- Hapus produk
- Kelola stok, harga, kategori

### 🛒 Pesanan
- Lihat semua pesanan
- Detail pesanan (customer, produk, total)

---

## Troubleshooting

### Error: "Missing SUPABASE_SERVICE_ROLE_KEY"
- Pastikan `.env.local` sudah ada di root project
- Pastikan `SUPABASE_SERVICE_ROLE_KEY` di-set dengan benar
- Jangan gunakan anon key, harus service role key

### Error: "already registered"
- Akun sudah ada di Supabase
- Script akan otomatis set admin role untuk akun yang ada
- Coba login dengan credentials di atas

### User tidak bisa akses admin page
- Pastikan user sudah di-assign sebagai admin di table `user_roles` (script seharusnya sudah melakukannya)
- Cek Supabase: table `user_roles` → pastikan ada row dengan role = 'admin'

---

## Cara Ubah Password Admin

1. Login dengan akun admin
2. Di aplikasi, cari menu "Profile" atau "Settings" (jika ada)
3. Atau langsung ubah di Supabase: **Authentication → Users → cari user → Reset password**

---

## Security Notes

⚠️ **PENTING:**
- Service Role Key adalah akses "superadmin" ke Supabase — jangan commit ke git!
- `.env.local` sudah di `.gitignore` (seharusnya), tapi double-check
- Ganti password default `admin123456` setelah production
- Gunakan password yang kuat untuk admin
