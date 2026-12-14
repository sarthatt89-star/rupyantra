# Rupyantra Accounting: SEO Plan

Date: 14 Dec 2026. Site: https://rupyantra-psi.vercel.app/accounting/

**Zaroori baat pehle:** is document mein keyword volume, difficulty ya competitor traffic ke asli numbers **nahi** hain. Mere paas live SEO tools (Ahrefs, Semrush, Search Console) ka access nahi tha. Jo numbers neeche hain woh sirf aapki site ke asli build se nikale gaye hain. Baaki sab ek **yojana** hai, aur har jagah likha hai ki asli data kahan se milega.

---

## 1. Site abhi kahan khadi hai (build se naapa gaya)

| Cheez | Sthiti |
|---|---|
| Total pages | 102 sitemap mein, 13 duplicate (Class 11 / Practical ke alias) jinka canonical doosre page par hai |
| Duplicate titles | 0 |
| Meta description | Sab 70 se 160 character ke beech |
| Title 60 character se lambe | 18 bache (pehle 80 the; lambe title Google mein kat jaate hain) |
| Structured data | BreadcrumbList, Article, FAQPage, DefinedTerm, WebApplication, Organization, WebSite |
| Sitemap | `sitemap.xml`, `sitemap-index.xml` aur 6 chhote sitemaps; `lastmod` nahi hai |
| Hindi content | Har lesson aur concept mein Devanagari explanation; glossary mein Hindi term |
| PageSpeed (9 Dec) | Mobile: Performance 96, Accessibility 93, Best Practices 100, SEO 100 |

**Ek sachchai:** `FAQPage` schema par Google ab zyada tar sites ko rich result nahi deta (2023 se yeh sirf sarkari aur health sites tak simit hai). Schema rakhna harmless hai aur doosre search engines aur AI answer engines ke kaam aa sakta hai, par FAQ dropdown dikhne ki ummeed mat rakhna.

---

## 2. Keyword research: yojana

### Step 1: asli data kahan se lena hai (sab free)
1. **Google Search Console** (sabse zaroori). Site verify karo, phir 2 se 4 hafte baad Performance report mein dekho kaun si queries par impressions aa rahe hain. Yahi aapka asli keyword data hai.
2. **Google Keyword Planner** (free Google Ads account se, bina paise diye). Volume ka range deta hai.
3. **Google Trends**: "depreciation calculator" vs "depreciation formula" jaisi tulna ke liye, aur India ke state-wise interest dekhne ke liye (Mar-Apr aur Nov-Dec mein exam season ka uchhal dekhne ko milta hai).
4. **Google autosuggest aur "People also ask"**: har topic ka naam search box mein likho aur sujhaye gaye shabd likh lo.
5. **Bing Webmaster Tools**: free hai, aur ChatGPT jaise tool Bing ka index use karte hain.

### Step 2: topic clusters (aapke maujooda pages ke hisaab se)

| Cluster | Search intent | Maujooda page | Example queries (andaaza, volume nahi) |
|---|---|---|---|
| Basics | Seekhna | Beginner lessons | accounting kya hai, accounting equation kya hai, debit credit rules |
| Class 11 / +1 | Padhai | Class 11 lessons | class 11 accountancy notes, depreciation class 11, bank reconciliation statement class 11 |
| Calculators | Kaam karna | 20 calculators | depreciation calculator, bank reconciliation statement format, average due date calculator |
| Hindi / Hinglish | Seekhna | Hindi box + glossary | assets kya hota hai, rokad bahi, journal entry kaise kare |
| Formats and tables | Reference | Tables and tools | debit credit rules table, trial balance format, journal entry format |
| Glossary | Matlab | 20 glossary pages | outstanding expenses meaning in hindi, prepaid expenses example |

### Step 3: har page ke liye ek "primary keyword"
Ek page, ek mukhya keyword, aur wahi keyword title, H1, pehle paragraph aur URL mein ho. Abhi yeh pattern lagbhag ban chuka hai. Jo calculators ke title `... Online India` par khatam hote hain unme "calculator" ke saath "format" ya "formula" wale variants alag FAQ mein jod do.

### Step 4: naye content ke avsar (maujooda gap)
Yeh sujhaav hain, search volume se pakke nahi:
1. **Glossary 20 se 60+ terms**. Chhote pages jinme definition, Hindi matlab, example aur journal entry ho. Isse sabse zyada long-tail search aati hai.
2. **Solved questions**: "journal entries with solutions", "trial balance questions with answers", "depreciation numericals". Practice section pehle se hai, ab use alag pages bana sakte ho.
3. **Format pages**: Trial Balance format, Cash Book format, Balance Sheet format (Class 11 aur Class 12 alag).
4. **Hindi lessons ke poore pages** (abhi Hindi sirf ek box mein hai). Pehle sabse zyada padhe jaane wale 5 lessons ke liye `/hi/` version sochna, par tabhi jab hreflang sahi se lagayein.
5. **Class 12 / Partnership** (goodwill calculator pehle se hai): partnership accounts ka naya section.

---

## 3. Competitor analysis: kaise karna hai

Live Google results yahan se check nahi ho sake, isliye neeche competitor ki **kism** di hai, aur karne ka tareeka. Naam wahi hain jo is vishay mein aam taur par dikhte hain; unka traffic ya ranking maine verify nahi ki.

| Kism | Udaharan (verify karna) | Unki taakat | Aapke liye mauka |
|---|---|---|---|
| Badi education sites | Vedantu, BYJU'S, Toppr, Khan Academy | Brand, bahut saare backlinks | Unke pages lambe aur ads se bhare hote hain; aapke tools aur working saaf aur free hain |
| Notes sites | Notes aur NCERT solution wali sites | Class 11 ke queries par pakad | Aapka interactive calculator aur step-by-step working unke paas nahi |
| Global accounting sites | AccountingCoach, Investopedia | Authority | India, Hindi aur Class 11 ka syllabus unke paas nahi |
| Business tools | Tally, ClearTax jaise tools ke blogs | GST aur business queries | Aapka focus padhai aur seekhna hai, filing nahi |

**Har ek ke liye yeh karo (30 minute per keyword):**
1. Google par apna primary keyword search karo (India se, incognito mein).
2. Top 5 pages kholo. Likho: kitne shabd, kitne headings, kya example hai, kya tool hai, kya Hindi hai.
3. Dekho woh kya **nahi** karte (jaise live calculator ya step-by-step). Wahi aapki jagah hai.
4. Apne page mein woh missing cheez daalo, aur unse behtar example do.

---

## 4. Backlink strategy (yojana, koi shortcut nahi)

Seedhi baat: nayi site ko backlinks mein samay lagta hai. Paid link, link exchange ya fake blog network **mat** lo. Google ise penalty deta hai.

### Aasaan aur safe tareeke
1. **Teachers aur coaching ko free resource ke roop mein dena.** Commerce teachers ko apne students ke liye "Class 11 accounting tools" ka link do. Teachers apne school ke page ya WhatsApp groups mein share karte hain.
2. **Solved example sheets (PDF)** banao jisme site ka link ho, aur Google Drive ya Telegram par share karo.
3. **YouTube**: ek calculator ka 2 minute ka screen-recording demo, description mein link.
4. **Q&A sites**: Quora aur Reddit (r/CommerceStudentsIndia jaise community) par asli jawab do aur jahan sach mein kaam aaye wahin link daalo. Sirf link phenkna spam maana jaata hai.
5. **GitHub README** mein site ka link (repo public hai).
6. **Local aur education directories**: "free accounting resources" list wali sites ko ek chhoti mail bhejo.

### Mail ka namuna
> Namaste, main Rupyantra chalata hoon, ek free accounting learning site jisme Class 11 ke lessons, Hindi explanation aur 20 calculators hain, sab bina sign-up ke. Agar aapki students ke liye resource list mein jagah ho to link yeh hai. Koi galti dikhe to zaroor batayein.

### Kya naapna hai
- Referring domains ki ginti (Search Console > Links, free).
- Naye link kahan se aaye.
- Kisi bhi link par paisa mat kharchna jab tak organic traffic na dikhne lage.

---

## 5. On-page aur technical: baaki kaam

| Kaam | Mahatva | Kaise |
|---|---|---|
| Search Console mein sitemap-index.xml submit karna | Bahut zaroori | Property add karo, DNS ya HTML tag se verify karo |
| Bing Webmaster Tools mein sitemap daalna | Zaroori | Search Console se import ho jaata hai |
| Bache 18 lambe titles chhote karna | Madhyam | Zyadatar Class 11 lessons aur kuch calculators |
| `lastmod` sitemap mein jodna | Madhyam | Sirf tab jab asli content badla ho (har build par date daalna galat hai) |
| Hindi versions ke liye `hreflang` | Sirf Hindi pages banne par | Galat hreflang nuksaan karta hai |
| `og-image.svg` ko PNG banana | Madhyam | Facebook aur WhatsApp preview SVG nahi dikhate; 1200×630 PNG chahiye |
| Internal links | Chalu | Har lesson mein related lessons aur tools hain, naye pages banne par bhi yahi pattern rakho |
| Core Web Vitals dobara naapna | Deploy ke baad | PageSpeed Insights chalao, mobile par |

---

## 6. 90 din ka plan

| Samay | Kaam |
|---|---|
| Hafta 1 | Search Console aur Bing mein site verify, sitemap submit, Vercel Analytics chalu |
| Hafta 2 to 4 | 5 se 10 teachers aur communities ko resource share karna; PNG og-image |
| Mahina 2 | Search Console ki asli queries dekhkar 10 naye pages (glossary + solved questions); sabse zyada impressions wale pages ke title/description behtar |
| Mahina 3 | 2 se 3 calculator demo video, format pages, Hindi pages ka pilot |

## 7. Kya naapna hai (KPI)

1. Search Console: impressions, clicks, average position (hafte mein ek baar).
2. Kitne pages indexed hain (Pages report).
3. Top 20 queries aur unke pages.
4. Calculator use: Vercel Analytics mein `tool_open` aur `tool_used` events pehle se bheje ja rahe hain.
5. Referring domains ki ginti.

**Yaad rakhein:** naye domain par 3 se 6 mahine mein hi asli asar dikhna shuru hota hai. Jaldi ranking ka wada koi nahi kar sakta.
