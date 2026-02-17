# 🎯 Comprehensive AI Prompt for MG Accounting Website Development

## 📋 Project Overview

**Project Name:** MG للمحاسبة والمراجعة القانونية (MG Accounting & Auditing)

**Project Type:** Static React Website (React 19 + Tailwind CSS 4 + TypeScript)

**Primary Language:** Arabic (RTL Support)

**Design Philosophy:** Modern Minimalist Professional

**Target Audience:** Egyptian businesses and companies needing accounting and legal services

---

## 🎨 Design System & Brand Identity

### Color Palette
- **Primary Color:** `#003366` (Deep Navy Blue)
- **Secondary Color:** `#666666` (Dark Gray)
- **Accent Color:** `#FFFFFF` (White)
- **Background:** `#F5F5F5` (Light Gray) for sections
- **Text Primary:** `#003366` (Navy Blue)
- **Text Secondary:** `#666666` (Gray)

### Typography
- **Font Family:** Tajawal (Arabic) + Inter (English)
- **Display Font:** Bold, 48-64px for headings
- **Body Font:** Regular, 16-18px for paragraphs
- **Font Weights:** 400 (Regular), 600 (Semibold), 700 (Bold)

### Spacing & Layout
- **Container Max Width:** 1280px
- **Padding Mobile:** 1rem (16px)
- **Padding Tablet:** 1.5rem (24px)
- **Padding Desktop:** 2rem (32px)
- **Border Radius:** 0.65rem (10px)
- **Shadows:** Subtle, professional (not excessive)

### Design Principles
1. **Minimalist:** Clean, uncluttered layouts with strategic whitespace
2. **Professional:** Corporate aesthetic suitable for legal/accounting firm
3. **Accessible:** High contrast, readable fonts, keyboard navigation
4. **Responsive:** Mobile-first approach, works on all devices
5. **RTL-Ready:** Full Arabic right-to-left support

---

## 📄 Website Structure & Pages

### Current Pages (DO NOT DELETE)
1. **Home Page** (`/client/src/pages/Home.tsx`)
   - Hero section with professional image
   - Statistics: +800 clients, +10 years experience, 5000+ consultation hours
   - Services overview (6 main services)
   - Why choose us section
   - Call-to-action buttons

2. **About Page** (`/client/src/pages/About.tsx`)
   - Company mission and vision
   - Focus on legal accounting and auditing (not just financial)
   - Less formal, professional Arabic tone
   - Core values section
   - Why choose us information

3. **Services Page** (`/client/src/pages/Services.tsx`)
   - **Accounting & Legal Services (12 services):**
     - تأسيس الشركات (Company Formation)
     - سجل تجاري (Commercial Registry)
     - بطاقة ضريبية (Tax Card)
     - عقد تأسيس (Formation Contract)
     - ملف شركة كامل (Complete Company File)
     - المحاسبة العامة (General Accounting)
     - المراجعة والتدقيق المالي القانوني (Legal Financial Audit)
     - التيسيرات الضريبية (Tax Facilities)
     - إعداد الميزانيات والقوائم المالية (Financial Statements)
     - الاستشارات المالية القانونية (Legal Financial Consulting)
     - تأسيس شركات في السعودية (Saudi Company Formation)
     - تأسيس شركات في الإمارات (UAE Company Formation)
   
   - **Tax Services (5 services):**
     - الإقرارات الضريبية (Tax Declarations)
     - القيمة المضافة (VAT)
     - الفاتورة الإلكترونية (E-Invoice)
     - الاشتراك في نظام التيسيرات الضريبية (Tax Facilities Registration)
     - الفحص الضريبي (Tax Audit)

4. **Clients & Achievements Page** (`/client/src/pages/Clients.tsx`)
   - **Success Stories (3 case studies)**
   - **Statistics (3 metrics):**
     - +800 documented clients
     - 15% average tax savings for clients
     - 5000+ consultation hours annually
   - **Sectors Served (8 sectors):**
     - التكنولوجيا والاتصالات
     - التجارة والتوزيع
     - الصناعة والتصنيع
     - العقارات والإنشاءات
     - السياحة والفنادق
     - الرعاية الصحية
     - التعليم والتدريب
     - إقامة استثمارية للأجانب
   - **NO TESTIMONIALS SECTION** (removed per requirements)

5. **Contact Page** (`/client/src/pages/Contact.tsx`)
   - **Contact Information:**
     - Phone: 01025811936
     - Email: mg25519321@gmail.com
     - WhatsApp: 01025811936
     - Address: مدينة نصر – 3 مكرر مكرم عبيد الرئيسي، بالتقاطع مع شارع مصطفى النحاس، بجوار محجوب مباشرة، الدور السادس (عمارة صيدليات العزبي)
   - **Business Hours:** Monday & Thursday 5 PM - 8 PM
   - **Map Link:** http://bit.ly/2WRhqjP
   - **NO CONTACT FORM** (removed per requirements)
   - Interactive map embedded
   - Direct call and WhatsApp buttons

### Pages to DELETE (if they exist)
- **Team Page** (`/client/src/pages/Team.tsx`) - REMOVE COMPLETELY
  - Temporarily removed until real team members are added
  - Remove from navigation

### Navigation Structure
```
Header Navigation:
├── الرئيسية (Home)
├── من نحن (About)
├── الخدمات (Services)
├── عملاؤنا (Clients)
└── تواصل معنا (Contact)

Footer Navigation:
├── Quick Links (same as header)
├── Services (4 main categories)
├── Contact Info
└── Social Media Links
```

---

## 🏗️ Project File Structure

```
mg_accounting_website/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Clients.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── NotFound.tsx
│   │   │   └── Team.tsx (TO BE DELETED)
│   │   ├── components/
│   │   │   ├── Layout.tsx (Header + Footer)
│   │   │   ├── ErrorBoundary.tsx
│   │   │   └── ui/ (shadcn/ui components)
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── App.tsx (Main router)
│   │   ├── main.tsx (Entry point)
│   │   └── index.css (Global styles)
│   ├── public/
│   │   ├── mg-logo.jpg (Company logo - landscape)
│   │   ├── hero-accounting.jpg
│   │   ├── team-meeting.jpg
│   │   └── financial-analysis.jpg
│   └── index.html
├── server/
│   └── index.ts (Express server - static files only)
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

---

## 🔧 Technology Stack

### Frontend
- **React:** 19.0.0
- **TypeScript:** 5.6.3
- **Tailwind CSS:** 4.1.14
- **Vite:** 7.1.7
- **Wouter:** 3.3.5 (Lightweight routing)
- **shadcn/ui:** Pre-built components
- **Lucide React:** Icons

### Build Tools
- **pnpm:** Package manager
- **ESBuild:** JavaScript bundler
- **PostCSS:** CSS processing
- **Autoprefixer:** CSS vendor prefixes

### Styling
- **Tailwind CSS 4** with OKLCH color format
- **CSS Variables** for theming
- **Custom Tailwind utilities** in `index.css`

---

## 📱 Responsive Design Breakpoints

```
Mobile:    < 640px   (sm)
Tablet:    640px+    (md)
Desktop:   1024px+   (lg)
Large:     1280px+   (xl)
```

---

## 🎯 Key Features & Requirements

### Current Features
✅ Full Arabic RTL support
✅ Professional minimalist design
✅ Mobile-responsive layout
✅ High-quality images
✅ Professional logo integration
✅ Contact information clearly displayed
✅ Multiple contact methods (phone, email, WhatsApp)
✅ Business hours display
✅ Embedded map
✅ Service listings with descriptions
✅ Client statistics
✅ Success stories
✅ Sectors served
✅ Professional footer with social links
✅ SEO-friendly structure

### Features to AVOID
❌ Contact form (removed per requirements)
❌ Team page (removed per requirements)
❌ Testimonials section (removed per requirements)
❌ Excessive animations
❌ Auto-playing videos
❌ Pop-ups or modals
❌ Cookie banners (unless required)

---

## 🚀 Development Workflow

### Running Locally
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
# Access at http://localhost:3000

# Build for production
pnpm build

# Preview production build
pnpm preview
```

### File Editing Guidelines
1. **Pages:** Edit files in `/client/src/pages/`
2. **Components:** Create reusable components in `/client/src/components/`
3. **Styles:** Modify global styles in `/client/src/index.css`
4. **Images:** Place static images in `/client/public/`
5. **Routes:** Update routes in `/client/src/App.tsx`

### Content Updates
- **Contact Info:** Update in `/client/src/pages/Contact.tsx`
- **Services:** Update in `/client/src/pages/Services.tsx`
- **Statistics:** Update in `/client/src/pages/Home.tsx` and `/client/src/pages/Clients.tsx`
- **Logo:** Replace `/client/public/mg-logo.jpg`

---

## 🔗 Domain & Deployment

### Domain Information
- **Target Domain:** https://www.mgaccounting.com
- **Current Status:** Ready for domain binding

### Deployment Options
1. **Netlify** (Recommended)
   - Drag & drop `/dist` folder
   - Or connect GitHub repository
   - Free SSL certificate included

2. **Vercel**
   - Connect GitHub repository
   - Automatic deployments
   - Free tier available

3. **GitHub Pages**
   - Deploy from `/dist` folder
   - Free hosting

### DNS Setup (for custom domain)
- Point domain to hosting provider's nameservers
- Or update DNS records (A, CNAME) as per hosting provider

---

## 📝 Content Guidelines

### Arabic Writing Style
- **Tone:** Professional but approachable (not too formal)
- **Language:** Modern Standard Arabic with professional terminology
- **Clarity:** Use simple, clear sentences
- **Structure:** Short paragraphs with clear headings

### Content Best Practices
1. Keep descriptions concise (2-3 sentences max)
2. Use bullet points for lists
3. Include specific numbers and statistics
4. Use action-oriented language
5. Focus on benefits, not just features

---

## 🔐 Security & Performance

### Security
- No sensitive data stored in frontend
- HTTPS required for production
- No API keys exposed in code
- Content Security Policy headers recommended

### Performance
- Images optimized and compressed
- Lazy loading for images
- Minimal JavaScript bundle
- CSS is minified
- Production build is optimized

### SEO
- Semantic HTML structure
- Meta tags in place
- Proper heading hierarchy
- Alt text for images
- Mobile-friendly design

---

## 🛠️ Common Development Tasks

### Adding a New Service
1. Edit `/client/src/pages/Services.tsx`
2. Add service object to `accountingServices` or `taxServices` array
3. Include title and description
4. Rebuild and test

### Updating Contact Information
1. Edit `/client/src/pages/Contact.tsx`
2. Update phone, email, address, hours
3. Update WhatsApp link
4. Update map link
5. Rebuild and test

### Changing Colors
1. Edit `/client/src/index.css`
2. Modify CSS variables in `:root` section
3. Use OKLCH format for colors
4. Rebuild and test

### Adding New Page
1. Create new file in `/client/src/pages/`
2. Create React component
3. Add route in `/client/src/App.tsx`
4. Add navigation link in `/client/src/components/Layout.tsx`
5. Rebuild and test

---

## 📞 Contact Information (For Reference)

- **Phone:** 01025811936
- **Email:** mg25519321@gmail.com
- **WhatsApp:** 01025811936
- **Address:** مدينة نصر – 3 مكرر مكرم عبيد الرئيسي، بالتقاطع مع شارع مصطفى النحاس، بجوار محجوب مباشرة، الدور السادس (عمارة صيدليات العزبي)
- **Business Hours:** Monday & Thursday 5 PM - 8 PM

---

## 🎓 Important Notes for Future Development

1. **Do NOT delete** the current pages unless explicitly instructed
2. **Maintain** the minimalist professional design philosophy
3. **Keep** the Arabic RTL support intact
4. **Update** both Home and Clients pages if changing statistics
5. **Test** on mobile devices before deploying
6. **Use** Tailwind utilities instead of custom CSS when possible
7. **Follow** the existing code style and structure
8. **Keep** images optimized and in `/client/public/`
9. **Update** the logo if a new one is provided
10. **Maintain** the professional tone in all content

---

## 📦 Deployment Checklist

Before deploying to production:
- [ ] All pages tested on mobile and desktop
- [ ] All links working correctly
- [ ] Contact information is accurate
- [ ] Logo and images are displaying correctly
- [ ] No console errors
- [ ] Build completes without errors
- [ ] Production build tested locally
- [ ] Domain DNS configured
- [ ] SSL certificate installed
- [ ] Analytics configured (if needed)

---

## 🔄 Version History

- **v1.0.0** (Dec 1, 2024)
  - Initial launch with all required pages
  - Professional minimalist design
  - Full Arabic RTL support
  - Contact information integrated
  - Services and clients pages complete
  - Logo integrated
  - Ready for domain binding

---

## 📧 Future Enhancements (Optional)

These features can be added later if needed:
- Blog section for articles
- Client testimonials (if re-added)
- Team member profiles (when ready)
- Online appointment booking
- Newsletter subscription
- Live chat support
- Multiple language support
- Mobile app
- Advanced analytics
- CRM integration

---

**Last Updated:** December 1, 2024
**Maintained By:** MG Accounting & Auditing
**Status:** Production Ready
