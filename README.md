# 🛡️ CyberGuard Pro

<div align="center">



![CyberGuard Pro](https://img.shields.io/badge/CyberGuard-Pro-00ffa3?style=for-the-badge&logo=shield&logoColor=black)




![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)




![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)




![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=for-the-badge&logo=tailwindcss)




![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)



**AI-Powered Cybersecurity Intelligence Platform**

*Defend the Digital Frontier — Phishing Detection, Spam Intelligence, Breach Monitoring & Malware Analysis*

[🚀 Live Demo](#) • [📖 Docs](#) • [🐛 Report Bug](#) • [✨ Request Feature](#)

</div>

---

## 📌 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Tools & Scanners](#-tools--scanners)
- [Free APIs Used](#-free-apis-used)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔍 About

**CyberGuard Pro** is a full-stack, AI-powered cybersecurity intelligence platform built for individuals and teams who want to stay protected online. It combines multiple free threat intelligence APIs with Groq's Llama 3.3 70B AI model to deliver real-time, accurate threat detection across URLs, phone numbers, emails, SMS messages, IP addresses, files, and passwords.

> Built with an industrial cyberpunk SOC (Security Operations Center) aesthetic — dark, sharp, and fast.

---

## ✨ Features

### 🔐 Security Tools
- ✅ **Phishing URL Detector** — Multi-engine URL threat analysis
- ✅ **Phone Number Scanner** — Spam detection + carrier intelligence
- ✅ **Email Analyzer** — Header analysis, SPF/DKIM/DMARC validation
- ✅ **SMS Spam Checker** — AI-powered SMS phishing detection
- ✅ **IP Address Scanner** — Reputation, geolocation, VPN/Proxy/Tor detection
- ✅ **Password Strength Checker** — Entropy analysis + breach detection (100% client-side)
- ✅ **File & Hash Scanner** — 72-engine malware detection
- ✅ **Dark Web Breach Monitor** — Check if your email was leaked

### 🌐 Platform Features
- ✅ **User Authentication** — Google OAuth + Email/Password
- ✅ **Personal Dashboard** — Scan history, stats, threat overview
- ✅ **Community Spam Hub** — Report and lookup spam numbers
- ✅ **Live Threat Feed** — Real-time cybersecurity news aggregator
- ✅ **Breach Email Alerts** — Get notified when your email leaks
- ✅ **Scan History Export** — Download as CSV
- ✅ **Rate Limiting** — Per-user/IP scan limits
- ✅ **Smart Caching** — Repeated scans return instant results
- ✅ **Mobile Responsive** — Full mobile support

---

## 🛠 Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2 | App Router, SSR, API Routes |
| TypeScript | 5.0 | Type Safety |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11 | Animations |
| Lucide React | 0.383 | Icons |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 14.2 | REST API |
| Prisma ORM | 5.x | Database ORM |
| PostgreSQL | 16 | Primary Database |
| NextAuth.js | 4.x | Authentication |
| bcryptjs | 2.4 | Password Hashing |
| rss-parser | 3.13 | Threat Feed RSS |

### AI & Intelligence
| Service | Purpose | Cost |
|---------|---------|------|
| Groq (Llama 3.3 70B) | AI threat analysis | 🆓 Free |
| VirusTotal | URL + File scanning | 🆓 Free |
| Google Safe Browsing | Phishing detection | 🆓 Free |

---

## 🔧 Tools & Scanners

### 1. 🔗 Phishing URL Detector
Paste any suspicious URL and get instant multi-engine analysis.

**How it works:**
1. Checks **Google Safe Browsing API** (real-time phishing database)
2. Scans via **VirusTotal** (72 antivirus engines)
3. Deep analysis via **URLScan.io** (screenshot + page analysis)
4. Verifies against **PhishTank** database
5. **Groq AI** synthesizes all results → final verdict

**Output:**
- Verdict: `SAFE` / `SUSPICIOUS` / `DANGEROUS`
- Risk Score: 0–100
- SSL status, Domain age, Blacklist hits, Redirect count
- Website screenshot preview
- AI explanation of threat

---

### 2. 📱 Phone Number Scanner
Identify spam callers and validate phone numbers worldwide.

**How it works:**
1. **AbstractAPI** validates number + gets carrier/region
2. **IPQualityScore** checks fraud score + spam signals
3. **Community Database** checks crowdsourced spam reports
4. **Groq AI** gives 2-sentence spam assessment

**Output:**
- Verdict: `SAFE` / `SPAM` / `SUSPICIOUS` / `INVALID`
- Spam Score: 0–100
- Carrier, Line type (Mobile/Landline/VoIP), Country, City
- Community reports count
- Report form for community contribution

---

### 3. 📧 Email Analyzer
Two modes — check an email address OR analyze a full email with headers.

**Mode A — Email Address:**
- Format validation
- MX record check
- Disposable email detection
- HIBP breach check

**Mode B — Full Email Analysis:**
- SPF / DKIM / DMARC validation
- Embedded URL scanning
- AI phishing language detection
- Spam score

---

### 4. 💬 SMS Spam Checker
Paste any SMS and detect if it's a scam, phishing, or spam.

**Detects:**
- 🏦 Fake bank alerts
- 🎁 Prize/lottery scams
- 📦 Fake delivery notifications
- 🔑 OTP theft attempts
- 🏛️ Government impersonation
- 💼 Job scams

**Output:** Verdict + Confidence % + Category + Flag list + Extracted link scans

---

### 5. 🌐 IP Address Scanner
Full reputation check on any IP address.

**Checks:**
- **IPInfo.io** → Country, City, ISP, ASN
- **AbuseIPDB** → Abuse confidence score + report history
- **IPQualityScore** → VPN/Proxy/Tor detection, fraud score
- **VirusTotal** → Malicious votes

**Output:** Threat score + Geo info + VPN/Proxy/Tor indicators + Abuse categories

---

### 6. 🔒 Password Strength Checker
100% client-side — your password **never leaves your browser**.

**Analysis:**
- Shannon entropy calculation
- Crack time estimation (offline attack at 10B/sec)
- Dictionary word detection (top 1000 common passwords)
- Keyboard walk patterns (qwerty, asdf, 1234...)
- Date pattern detection
- **Have I Been Pwned** k-anonymity check (safe hash prefix method)
- Character type breakdown

**Output:** Strength meter + Crack time + HIBP result + Specific improvement tips + Password generator

---

### 7. 📁 File & Hash Scanner
Check any file or hash against 72 antivirus engines.

**Accepts:**
- MD5 hash (32 chars)
- SHA1 hash (40 chars)
- SHA256 hash (64 chars)
- File upload (max 32MB) — hash computed client-side

**Powered by:**
- **VirusTotal** — 72-engine detection
- **MalwareBazaar** — Malware family database
- **Hybrid Analysis** — Sandbox analysis

**Output:** Detection ratio + Malware family + Tags + Engine-by-engine breakdown + AI explanation

---

### 8. 🚨 Dark Web Breach Monitor
Check if your email appeared in any known data breach.

**Powered by:** Have I Been Pwned (HIBP)

**Output:**
- List of all breaches with dates + affected accounts
- Data types exposed per breach
- Severity rating (LOW / MEDIUM / HIGH / CRITICAL)
- Specific action recommendations
- Email monitoring alerts (Pro feature)

---

## 🆓 Free APIs Used

| API | Free Limit | Used For |
|-----|-----------|---------|
| [VirusTotal](https://virustotal.com) | 4 req/min, 500/day | URL + Hash scanning |
| [Google Safe Browsing](https://developers.google.com/safe-browsing) | 10,000 req/day | Phishing detection |
| [URLScan.io](https://urlscan.io) | 1,000 scans/day | URL screenshot + analysis |
| [PhishTank](https://phishtank.org) | Unlimited reads | Phishing database |
| [AbuseIPDB](https://abuseipdb.com) | 1,000 req/day | IP reputation |
| [IPInfo.io](https://ipinfo.io) | 50,000 req/month | IP geolocation |
| [IPQualityScore](https://ipqualityscore.com) | 200 req/day | Fraud scoring |
| [Have I Been Pwned](https://haveibeenpwned.com) | Unlimited (public) | Breach detection |
| [MalwareBazaar](https://bazaar.abuse.ch) | Unlimited | Hash malware lookup |
| [Hybrid Analysis](https://hybrid-analysis.com) | 200 req/day | File sandbox |
| [AbstractAPI Phone](https://abstractapi.com) | 250 req/month | Phone validation |
| [AbstractAPI Email](https://abstractapi.com) | 100 req/month | Email validation |
| [Groq](https://console.groq.com) | Generous free tier | AI analysis (Llama 3.3 70B) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/cyberguard-pro.git
cd cyberguard-pro

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# Fill in all API keys (see Environment Variables section)

# 4. Setup database
npx prisma generate
npx prisma db push
npx prisma db seed

# 5. Run development server
npm run dev# 🛡️ CyberGuard Pro

<div align="center">



![CyberGuard Pro](https://img.shields.io/badge/CyberGuard-Pro-00ffa3?style=for-the-badge&logo=shield&logoColor=black)




![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)




![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)




![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=for-the-badge&logo=tailwindcss)




![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)



**AI-Powered Cybersecurity Intelligence Platform**

*Defend the Digital Frontier — Phishing Detection, Spam Intelligence, Breach Monitoring & Malware Analysis*

[🚀 Live Demo](#) • [📖 Docs](#) • [🐛 Report Bug](#) • [✨ Request Feature](#)

</div>

---

## 📌 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Tools & Scanners](#-tools--scanners)
- [Free APIs Used](#-free-apis-used)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔍 About

**CyberGuard Pro** is a full-stack, AI-powered cybersecurity intelligence platform built for individuals and teams who want to stay protected online. It combines multiple free threat intelligence APIs with Groq's Llama 3.3 70B AI model to deliver real-time, accurate threat detection across URLs, phone numbers, emails, SMS messages, IP addresses, files, and passwords.

> Built with an industrial cyberpunk SOC (Security Operations Center) aesthetic — dark, sharp, and fast.

---

## ✨ Features

### 🔐 Security Tools
- ✅ **Phishing URL Detector** — Multi-engine URL threat analysis
- ✅ **Phone Number Scanner** — Spam detection + carrier intelligence
- ✅ **Email Analyzer** — Header analysis, SPF/DKIM/DMARC validation
- ✅ **SMS Spam Checker** — AI-powered SMS phishing detection
- ✅ **IP Address Scanner** — Reputation, geolocation, VPN/Proxy/Tor detection
- ✅ **Password Strength Checker** — Entropy analysis + breach detection (100% client-side)
- ✅ **File & Hash Scanner** — 72-engine malware detection
- ✅ **Dark Web Breach Monitor** — Check if your email was leaked

### 🌐 Platform Features
- ✅ **User Authentication** — Google OAuth + Email/Password
- ✅ **Personal Dashboard** — Scan history, stats, threat overview
- ✅ **Community Spam Hub** — Report and lookup spam numbers
- ✅ **Live Threat Feed** — Real-time cybersecurity news aggregator
- ✅ **Breach Email Alerts** — Get notified when your email leaks
- ✅ **Scan History Export** — Download as CSV
- ✅ **Rate Limiting** — Per-user/IP scan limits
- ✅ **Smart Caching** — Repeated scans return instant results
- ✅ **Mobile Responsive** — Full mobile support

---

## 🛠 Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2 | App Router, SSR, API Routes |
| TypeScript | 5.0 | Type Safety |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11 | Animations |
| Lucide React | 0.383 | Icons |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 14.2 | REST API |
| Prisma ORM | 5.x | Database ORM |
| PostgreSQL | 16 | Primary Database |
| NextAuth.js | 4.x | Authentication |
| bcryptjs | 2.4 | Password Hashing |
| rss-parser | 3.13 | Threat Feed RSS |

### AI & Intelligence
| Service | Purpose | Cost |
|---------|---------|------|
| Groq (Llama 3.3 70B) | AI threat analysis | 🆓 Free |
| VirusTotal | URL + File scanning | 🆓 Free |
| Google Safe Browsing | Phishing detection | 🆓 Free |

---

## 🔧 Tools & Scanners

### 1. 🔗 Phishing URL Detector
Paste any suspicious URL and get instant multi-engine analysis.

**How it works:**
1. Checks **Google Safe Browsing API** (real-time phishing database)
2. Scans via **VirusTotal** (72 antivirus engines)
3. Deep analysis via **URLScan.io** (screenshot + page analysis)
4. Verifies against **PhishTank** database
5. **Groq AI** synthesizes all results → final verdict

**Output:**
- Verdict: `SAFE` / `SUSPICIOUS` / `DANGEROUS`
- Risk Score: 0–100
- SSL status, Domain age, Blacklist hits, Redirect count
- Website screenshot preview
- AI explanation of threat

---

### 2. 📱 Phone Number Scanner
Identify spam callers and validate phone numbers worldwide.

**How it works:**
1. **AbstractAPI** validates number + gets carrier/region
2. **IPQualityScore** checks fraud score + spam signals
3. **Community Database** checks crowdsourced spam reports
4. **Groq AI** gives 2-sentence spam assessment

**Output:**
- Verdict: `SAFE` / `SPAM` / `SUSPICIOUS` / `INVALID`
- Spam Score: 0–100
- Carrier, Line type (Mobile/Landline/VoIP), Country, City
- Community reports count
- Report form for community contribution

---

### 3. 📧 Email Analyzer
Two modes — check an email address OR analyze a full email with headers.

**Mode A — Email Address:**
- Format validation
- MX record check
- Disposable email detection
- HIBP breach check

**Mode B — Full Email Analysis:**
- SPF / DKIM / DMARC validation
- Embedded URL scanning
- AI phishing language detection
- Spam score

---

### 4. 💬 SMS Spam Checker
Paste any SMS and detect if it's a scam, phishing, or spam.

**Detects:**
- 🏦 Fake bank alerts
- 🎁 Prize/lottery scams
- 📦 Fake delivery notifications
- 🔑 OTP theft attempts
- 🏛️ Government impersonation
- 💼 Job scams

**Output:** Verdict + Confidence % + Category + Flag list + Extracted link scans

---

### 5. 🌐 IP Address Scanner
Full reputation check on any IP address.

**Checks:**
- **IPInfo.io** → Country, City, ISP, ASN
- **AbuseIPDB** → Abuse confidence score + report history
- **IPQualityScore** → VPN/Proxy/Tor detection, fraud score
- **VirusTotal** → Malicious votes

**Output:** Threat score + Geo info + VPN/Proxy/Tor indicators + Abuse categories

---

### 6. 🔒 Password Strength Checker
100% client-side — your password **never leaves your browser**.

**Analysis:**
- Shannon entropy calculation
- Crack time estimation (offline attack at 10B/sec)
- Dictionary word detection (top 1000 common passwords)
- Keyboard walk patterns (qwerty, asdf, 1234...)
- Date pattern detection
- **Have I Been Pwned** k-anonymity check (safe hash prefix method)
- Character type breakdown

**Output:** Strength meter + Crack time + HIBP result + Specific improvement tips + Password generator

---

### 7. 📁 File & Hash Scanner
Check any file or hash against 72 antivirus engines.

**Accepts:**
- MD5 hash (32 chars)
- SHA1 hash (40 chars)
- SHA256 hash (64 chars)
- File upload (max 32MB) — hash computed client-side

**Powered by:**
- **VirusTotal** — 72-engine detection
- **MalwareBazaar** — Malware family database
- **Hybrid Analysis** — Sandbox analysis

**Output:** Detection ratio + Malware family + Tags + Engine-by-engine breakdown + AI explanation

---

### 8. 🚨 Dark Web Breach Monitor
Check if your email appeared in any known data breach.

**Powered by:** Have I Been Pwned (HIBP)

**Output:**
- List of all breaches with dates + affected accounts
- Data types exposed per breach
- Severity rating (LOW / MEDIUM / HIGH / CRITICAL)
- Specific action recommendations
- Email monitoring alerts (Pro feature)

---

## 🆓 Free APIs Used

| API | Free Limit | Used For |
|-----|-----------|---------|
| [VirusTotal](https://virustotal.com) | 4 req/min, 500/day | URL + Hash scanning |
| [Google Safe Browsing](https://developers.google.com/safe-browsing) | 10,000 req/day | Phishing detection |
| [URLScan.io](https://urlscan.io) | 1,000 scans/day | URL screenshot + analysis |
| [PhishTank](https://phishtank.org) | Unlimited reads | Phishing database |
| [AbuseIPDB](https://abuseipdb.com) | 1,000 req/day | IP reputation |
| [IPInfo.io](https://ipinfo.io) | 50,000 req/month | IP geolocation |
| [IPQualityScore](https://ipqualityscore.com) | 200 req/day | Fraud scoring |
| [Have I Been Pwned](https://haveibeenpwned.com) | Unlimited (public) | Breach detection |
| [MalwareBazaar](https://bazaar.abuse.ch) | Unlimited | Hash malware lookup |
| [Hybrid Analysis](https://hybrid-analysis.com) | 200 req/day | File sandbox |
| [AbstractAPI Phone](https://abstractapi.com) | 250 req/month | Phone validation |
| [AbstractAPI Email](https://abstractapi.com) | 100 req/month | Email validation |
| [Groq](https://console.groq.com) | Generous free tier | AI analysis (Llama 3.3 70B) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/cyberguard-pro.git
cd cyberguard-pro

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# Fill in all API keys (see Environment Variables section)

# 4. Setup database
npx prisma generate
npx prisma db push
npx prisma db seed

# 5. Run development server
npm run dev# 🛡️ CyberGuard Pro

<div align="center">



![CyberGuard Pro](https://img.shields.io/badge/CyberGuard-Pro-00ffa3?style=for-the-badge&logo=shield&logoColor=black)




![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)




![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)




![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=for-the-badge&logo=tailwindcss)




![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)



**AI-Powered Cybersecurity Intelligence Platform**

*Defend the Digital Frontier — Phishing Detection, Spam Intelligence, Breach Monitoring & Malware Analysis*

[🚀 Live Demo](#) • [📖 Docs](#) • [🐛 Report Bug](#) • [✨ Request Feature](#)

</div>

---

## 📌 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Tools & Scanners](#-tools--scanners)
- [Free APIs Used](#-free-apis-used)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔍 About

**CyberGuard Pro** is a full-stack, AI-powered cybersecurity intelligence platform built for individuals and teams who want to stay protected online. It combines multiple free threat intelligence APIs with Groq's Llama 3.3 70B AI model to deliver real-time, accurate threat detection across URLs, phone numbers, emails, SMS messages, IP addresses, files, and passwords.

> Built with an industrial cyberpunk SOC (Security Operations Center) aesthetic — dark, sharp, and fast.

---

## ✨ Features

### 🔐 Security Tools
- ✅ **Phishing URL Detector** — Multi-engine URL threat analysis
- ✅ **Phone Number Scanner** — Spam detection + carrier intelligence
- ✅ **Email Analyzer** — Header analysis, SPF/DKIM/DMARC validation
- ✅ **SMS Spam Checker** — AI-powered SMS phishing detection
- ✅ **IP Address Scanner** — Reputation, geolocation, VPN/Proxy/Tor detection
- ✅ **Password Strength Checker** — Entropy analysis + breach detection (100% client-side)
- ✅ **File & Hash Scanner** — 72-engine malware detection
- ✅ **Dark Web Breach Monitor** — Check if your email was leaked

### 🌐 Platform Features
- ✅ **User Authentication** — Google OAuth + Email/Password
- ✅ **Personal Dashboard** — Scan history, stats, threat overview
- ✅ **Community Spam Hub** — Report and lookup spam numbers
- ✅ **Live Threat Feed** — Real-time cybersecurity news aggregator
- ✅ **Breach Email Alerts** — Get notified when your email leaks
- ✅ **Scan History Export** — Download as CSV
- ✅ **Rate Limiting** — Per-user/IP scan limits
- ✅ **Smart Caching** — Repeated scans return instant results
- ✅ **Mobile Responsive** — Full mobile support

---

## 🛠 Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2 | App Router, SSR, API Routes |
| TypeScript | 5.0 | Type Safety |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11 | Animations |
| Lucide React | 0.383 | Icons |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 14.2 | REST API |
| Prisma ORM | 5.x | Database ORM |
| PostgreSQL | 16 | Primary Database |
| NextAuth.js | 4.x | Authentication |
| bcryptjs | 2.4 | Password Hashing |
| rss-parser | 3.13 | Threat Feed RSS |

### AI & Intelligence
| Service | Purpose | Cost |
|---------|---------|------|
| Groq (Llama 3.3 70B) | AI threat analysis | 🆓 Free |
| VirusTotal | URL + File scanning | 🆓 Free |
| Google Safe Browsing | Phishing detection | 🆓 Free |

---

## 🔧 Tools & Scanners

### 1. 🔗 Phishing URL Detector
Paste any suspicious URL and get instant multi-engine analysis.

**How it works:**
1. Checks **Google Safe Browsing API** (real-time phishing database)
2. Scans via **VirusTotal** (72 antivirus engines)
3. Deep analysis via **URLScan.io** (screenshot + page analysis)
4. Verifies against **PhishTank** database
5. **Groq AI** synthesizes all results → final verdict

**Output:**
- Verdict: `SAFE` / `SUSPICIOUS` / `DANGEROUS`
- Risk Score: 0–100
- SSL status, Domain age, Blacklist hits, Redirect count
- Website screenshot preview
- AI explanation of threat

---

### 2. 📱 Phone Number Scanner
Identify spam callers and validate phone numbers worldwide.

**How it works:**
1. **AbstractAPI** validates number + gets carrier/region
2. **IPQualityScore** checks fraud score + spam signals
3. **Community Database** checks crowdsourced spam reports
4. **Groq AI** gives 2-sentence spam assessment

**Output:**
- Verdict: `SAFE` / `SPAM` / `SUSPICIOUS` / `INVALID`
- Spam Score: 0–100
- Carrier, Line type (Mobile/Landline/VoIP), Country, City
- Community reports count
- Report form for community contribution

---

### 3. 📧 Email Analyzer
Two modes — check an email address OR analyze a full email with headers.

**Mode A — Email Address:**
- Format validation
- MX record check
- Disposable email detection
- HIBP breach check

**Mode B — Full Email Analysis:**
- SPF / DKIM / DMARC validation
- Embedded URL scanning
- AI phishing language detection
- Spam score

---

### 4. 💬 SMS Spam Checker
Paste any SMS and detect if it's a scam, phishing, or spam.

**Detects:**
- 🏦 Fake bank alerts
- 🎁 Prize/lottery scams
- 📦 Fake delivery notifications
- 🔑 OTP theft attempts
- 🏛️ Government impersonation
- 💼 Job scams

**Output:** Verdict + Confidence % + Category + Flag list + Extracted link scans

---

### 5. 🌐 IP Address Scanner
Full reputation check on any IP address.

**Checks:**
- **IPInfo.io** → Country, City, ISP, ASN
- **AbuseIPDB** → Abuse confidence score + report history
- **IPQualityScore** → VPN/Proxy/Tor detection, fraud score
- **VirusTotal** → Malicious votes

**Output:** Threat score + Geo info + VPN/Proxy/Tor indicators + Abuse categories

---

### 6. 🔒 Password Strength Checker
100% client-side — your password **never leaves your browser**.

**Analysis:**
- Shannon entropy calculation
- Crack time estimation (offline attack at 10B/sec)
- Dictionary word detection (top 1000 common passwords)
- Keyboard walk patterns (qwerty, asdf, 1234...)
- Date pattern detection
- **Have I Been Pwned** k-anonymity check (safe hash prefix method)
- Character type breakdown

**Output:** Strength meter + Crack time + HIBP result + Specific improvement tips + Password generator

---

### 7. 📁 File & Hash Scanner
Check any file or hash against 72 antivirus engines.

**Accepts:**
- MD5 hash (32 chars)
- SHA1 hash (40 chars)
- SHA256 hash (64 chars)
- File upload (max 32MB) — hash computed client-side

**Powered by:**
- **VirusTotal** — 72-engine detection
- **MalwareBazaar** — Malware family database
- **Hybrid Analysis** — Sandbox analysis

**Output:** Detection ratio + Malware family + Tags + Engine-by-engine breakdown + AI explanation

---

### 8. 🚨 Dark Web Breach Monitor
Check if your email appeared in any known data breach.

**Powered by:** Have I Been Pwned (HIBP)

**Output:**
- List of all breaches with dates + affected accounts
- Data types exposed per breach
- Severity rating (LOW / MEDIUM / HIGH / CRITICAL)
- Specific action recommendations
- Email monitoring alerts (Pro feature)

---

## 🆓 Free APIs Used

| API | Free Limit | Used For |
|-----|-----------|---------|
| [VirusTotal](https://virustotal.com) | 4 req/min, 500/day | URL + Hash scanning |
| [Google Safe Browsing](https://developers.google.com/safe-browsing) | 10,000 req/day | Phishing detection |
| [URLScan.io](https://urlscan.io) | 1,000 scans/day | URL screenshot + analysis |
| [PhishTank](https://phishtank.org) | Unlimited reads | Phishing database |
| [AbuseIPDB](https://abuseipdb.com) | 1,000 req/day | IP reputation |
| [IPInfo.io](https://ipinfo.io) | 50,000 req/month | IP geolocation |
| [IPQualityScore](https://ipqualityscore.com) | 200 req/day | Fraud scoring |
| [Have I Been Pwned](https://haveibeenpwned.com) | Unlimited (public) | Breach detection |
| [MalwareBazaar](https://bazaar.abuse.ch) | Unlimited | Hash malware lookup |
| [Hybrid Analysis](https://hybrid-analysis.com) | 200 req/day | File sandbox |
| [AbstractAPI Phone](https://abstractapi.com) | 250 req/month | Phone validation |
| [AbstractAPI Email](https://abstractapi.com) | 100 req/month | Email validation |
| [Groq](https://console.groq.com) | Generous free tier | AI analysis (Llama 3.3 70B) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/cyberguard-pro.git
cd cyberguard-pro

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# Fill in all API keys (see Environment Variables section)

# 4. Setup database
npx prisma generate
npx prisma db push
npx prisma db seed

# 5. Run development server
npm run dev
