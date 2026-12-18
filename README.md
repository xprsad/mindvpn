# Mind VPN — Connect. Browse. Freedom.

[![Live Website](https://img.shields.io/badge/Website-xprsad.github.io%2Fmindvpn-blue?style=for-the-badge)](https://xprsad.github.io/mindvpn/)
[![Latest Release](https://img.shields.io/github/v/release/xprsad/mindvpn?style=for-the-badge&color=brightgreen)](https://github.com/xprsad/mindvpn/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/xprsad/mindvpn/releases/latest)
[![Protocol](https://img.shields.io/badge/Protocol-WireGuard-88171A?style=for-the-badge)](https://www.wireguard.com/)

**Mind VPN** is a fast, lightweight, and transparent **WireGuard® VPN for Android**. No account or sign-up required — tap connect, watch a short rewarded ad to unlock **1 or 6 hours** of encrypted browsing, and go.

👉 **Official Website & Interactive Preview:** https://xprsad.github.io/mindvpn/  
📥 **Direct APK Download (`v1.0.0`):** https://github.com/xprsad/mindvpn/releases/latest

---

## ✨ Why Mind VPN?

- **⚡ Powered by WireGuard:** Modern, audited cryptography with low battery drain and fast handshakes.
- **🔓 Zero Sign-Up:** Connects using an anonymous device ID — no email, phone number, or password needed.
- **🎁 Free Time-Based Access:** Watch a short rewarded ad to unlock **1 hour** or **6 hours** of VPN access.
- **🛡️ Transparent by Design:** Clear, plain-language Privacy Policy, Terms, Acceptable Use, and one-tap **Delete My Data** support.
- **📦 Clean & Lightweight:** Minimal Android APK (~14 MB) with a distraction-free interface.

---

## 📲 Download & Verify

Download the latest signed release APK directly from [GitHub Releases](https://github.com/xprsad/mindvpn/releases/latest) or from the [Mind VPN Website](https://xprsad.github.io/mindvpn/#download).

- **File:** `MindVPN.apk` (also included in repo as `MindVPN-release.apk`)
- **Version:** `v1.0.0`
- **SHA-256:** `da894ca1420a8d27c91cbe5939f4aefcbf3722d02716e99467468958b8c16c21`

---

## 🌐 Repository Structure

Pure static HTML/CSS/JS website deployed via GitHub Pages (`.github/workflows/pages.yml`):
- `index.html` — Landing page, interactive app preview, install guide, live APK download & FAQ
- `privacy.html`, `terms.html`, `acceptable-use.html`, `delete-data.html`, `contact.html`, `404.html`
- `js/config.js` & `js/main.js` — Automatically fetches the latest GitHub Release APK, version, size, and SHA-256 checksum
