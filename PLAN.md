# Lasi Welfare Foundation Trust — Website Plan

**Organization:** Lasi Welfare Foundation Trust
**Union Sadar (President):** Faisal Umar
**Photo:** `assets/images/faisal-umar.webp`

---

## 1. Website ka Maqsad (Goals)

1. Trust ki pehchan banana — logon ko pata chale trust kya kaam karta hai.
2. **Donations** jama karna (bank transfer, JazzCash, Easypaisa, baad mein online payment).
3. **Members / Volunteers** ki registration.
4. Madad ke talabgar logon ki **applications** (ration, ilaj, taleem, shadi, etc.).
5. Kaam ki **transparency** — projects, photos, reports dikhana taa ke donors ka bharosa bane.

---

## 2. Pages / Sitemap

| # | Page | Content |
|---|------|---------|
| 1 | **Home** | Hero banner (trust ka naam + slogan + "Donate Now" button), Sadar ka paigham (Faisal Umar ki photo ke saath), stats counter (families helped, members, projects), latest projects, gallery preview, donate CTA |
| 2 | **About Us** | Trust ki tareekh (history), mission & vision, registration number, trust ke usool |
| 3 | **Union / Team** | **Union Sadar: Faisal Umar** (bari photo + paigham), baqi office bearers (Naib Sadar, General Secretary, Finance Secretary, members) cards mein |
| 4 | **Our Work / Programs** | Ration distribution, medical help, taleem (scholarships), shadi mein madad, emergency relief, qabristan / masjid ke kaam — har program ka alag card |
| 5 | **Projects / Events** | Har event ki post: date, jagah, photos, kitne logon ki madad hui |
| 6 | **Gallery** | Photos & videos (albums by event) |
| 7 | **Donate** | Bank account details, JazzCash/Easypaisa numbers, QR code, Zakat / Sadqa / Atiya options, donation form (naam, amount, raseed upload) |
| 8 | **Become a Member / Volunteer** | Registration form (naam, walid ka naam, CNIC, phone, address, area) |
| 9 | **Apply for Help** | Madad ki darkhwast ka form (zaroorat ki qism, family details, documents upload) |
| 10 | **News / Announcements** | Elaanaat, meetings, upcoming events |
| 11 | **Contact Us** | Office address, Google Map, phone, WhatsApp button, email, contact form |

**Har page par:** Header (logo + menu + Donate button), Footer (contact, social links, quick links), floating **WhatsApp** button.

---

## 3. Design

- **Zaban:** Urdu + English dono (language switch button). Urdu ke liye *Noto Nastaliq Urdu* font, RTL support.
- **Rang (colors):** Green (welfare/umeed) + white + halka gold accent. *(Agar trust ka logo hai to us ke colors use honge.)*
- **Style:** Saaf, simple, mobile-first — zyada tar log mobile se dekhenge.
- **Sadar section:** Faisal Umar ki photo dark background par professional look deti hai — Home par "Sadar ka Paigham" section mein card style mein lagayenge.

---

## 4. Technology

| Cheez | Choice | Wajah |
|-------|--------|-------|
| Frontend | **Next.js + Tailwind CSS** | Fast, SEO friendly, mobile responsive |
| Content / Database | **Supabase** (forms, members, applications, donations record) | Free tier, admin dashboard, file uploads |
| Hosting | **Vercel** | Free, fast, automatic deploy from GitHub |
| Domain | `lasiwelfare.org` / `.pk` (jo available ho) | |
| Images | Next.js Image optimization (webp) | |

### Admin Panel (Phase 2)
Login ke baad trust ke log khud:
- Naye projects / news / gallery photos daal saken
- Member registrations aur madad ki applications dekh / approve kar saken
- Donations ka record rakh saken aur report (Excel) nikaal saken

---

## 5. Kaam ke Phases (Timeline)

### Phase 1 — Basic Website (pehle hafte)
- [x] Project setup (Next.js + Tailwind), Urdu/English support
- [x] Header, Footer, WhatsApp button
- [x] Home, About, Union/Team, Programs, Donate, Contact pages
- [x] Faisal Umar ki photo aur paigham
- [x] Mobile responsive testing
- [ ] Vercel par deploy

### Phase 1.5 — Extra Pages
- [x] Projects / Events page
- [x] Gallery page (placeholder photos)
- [x] News / Announcements page
- [x] Asli logo lagana
- [x] Mobile responsive (360px se desktop tak, English + Urdu)

### Phase 2 — Forms (WhatsApp)
- [x] Member / Volunteer registration form (`/membership`)
- [x] Apply for Help form (`/apply`) — documents WhatsApp chat mein attach hote hain
- [x] Donation details form (Donate page par) — raseed WhatsApp chat mein
- [x] Har form validate hota hai (CNIC, mobile number) aur WhatsApp par ready message khulta hai, reference number ke saath
- [ ] (Baad mein, agar zaroorat ho) Database (Supabase) mein save karna

### Phase 3 — Admin Panel
- [ ] Admin login
- [ ] Projects / News / Gallery manage karna
- [ ] Applications & members ki list, approve/reject
- [ ] Donation reports

### Phase 4 — Extra (baad mein)
- [ ] Online payment gateway (JazzCash / Easypaisa API)
- [ ] Member ID card generate (PDF)
- [ ] SMS / WhatsApp notifications
- [ ] Annual report download

---

## 6. Aap se Chahiye (Required Information)

Website shuru karne ke liye ye cheezein bhej dein:

1. **Naam ki spelling:** "Lasi" ✅ — Urdu mein naam kaise likha jaye?
2. **Logo** (agar hai)
3. **Slogan / tagline** (misal: "Khidmat-e-Khalq Hamara Mission")
4. **Sadar ka paigham** — Faisal Umar ki taraf se 3-4 lines
5. **Baqi union members** ke naam, ohde (designations) aur photos
6. **Trust ki history** — kab bana, kahan, registration number
7. **Programs** jo trust abhi chala raha hai
8. **Donation details** — bank account, JazzCash/Easypaisa number
9. **Contact** — office address, phone, WhatsApp, email, Facebook page
10. **Purane events ki photos** (gallery ke liye)

> Jab tak ye info nahi milti, Phase 1 placeholder (dummy) text ke saath shuru kiya ja sakta hai, baad mein asli content daal denge.
