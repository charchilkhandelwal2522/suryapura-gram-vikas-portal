# सूर्यपुरा ग्राम विकास पोर्टल

काल्पनिक ग्राम विकास डेमो — React + Vite पर बना premium, mobile-friendly पोर्टल।

## विषय

- गांव का विकास
- शिक्षा, किसान, सड़क, पंचायत
- डिजिटल पहचान
- ग्राम विकास अम्बेसडर (हीरो कैरेक्टर)

## चलाना

```bash
npm install
npm run dev
```

ब्राउज़र में: `http://localhost:5173`

## बिल्ड

```bash
npm run build
npm run preview
```

## GitHub और GitLab पर push करें

### 1. दोनों पर empty repository बनाएं

- **GitHub:** [github.com/new](https://github.com/new) — नाम: `suryapura-gram-vikas` (बिना README)
- **GitLab:** [gitlab.com/projects/new](https://gitlab.com/projects/new) — same name, **Initialize with README** unchecked

### 2. Remotes जोड़ें (अपना username बदलें)

```bash
cd c:\xampp2\htdocs\demo

git remote add github https://github.com/YOUR_USERNAME/suryapura-gram-vikas.git
git remote add gitlab https://gitlab.com/YOUR_USERNAME/suryapura-gram-vikas.git
```

SSH use करें तो:

```bash
git remote add github git@github.com:YOUR_USERNAME/suryapura-gram-vikas.git
git remote add gitlab git@gitlab.com:YOUR_USERNAME/suryapura-gram-vikas.git
```

### 3. Push

```bash
git push -u github main
git push -u gitlab main
```

आगे के बदलाव दोनों पर:

```bash
git push github main
git push gitlab main
```

## नोट

यह एक **fictional demo** है — वास्तविक सरकारी पोर्टल नहीं।
