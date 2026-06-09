# ⚡ SPARTAAN
**SANY Parts Automation & Analytics Network**

Platform manajemen spare parts SANY yang menghubungkan tim internal dan customer secara real-time.

## Features (Phase 1)
- 📊 Dashboard inventory & revenue overview
- 🔧 PM Calculator (250/500/1000/2000 Jam)
- 📋 Quotation Builder + PDF Generator
- 🔍 Part Finder dengan filter unit & tier
- 📁 History quotation tersimpan di Supabase

## Stack
- Frontend: Vanilla HTML/CSS/JS (zero dependencies except jsPDF + Supabase)
- Database: Supabase (PostgreSQL)
- Hosting: GitHub Pages / Railway
- Automation: n8n (Phase 3)

## Setup
1. Run SQL di Supabase: `sql/001_init.sql` lalu `sql/002_seed_parts.sql`
2. Buka `index.html` langsung di browser atau deploy ke GitHub Pages

## Data
- 445 parts aktif dari 6 model unit SANY
- SKT80S, SKT90S, SKT105S, SRT95C, SYZ326, SYZ440C
