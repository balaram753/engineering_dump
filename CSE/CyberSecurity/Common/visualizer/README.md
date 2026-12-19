# Cybersecurity Common Roadmap

The universal foundation required across **every Cybersecurity role and domain** (Red Team / Pentesting, Blue Team / SOC, AppSec, Cloud Security, DFIR, and GRC).

## OS & Command Line

Operating system internals and command-line fluency across Linux and Windows.

### Linux Fundamentals & CLI

Filesystem hierarchy (`/etc`, `/var`, `/proc`, `/home`), users/groups, `chmod`/`chown`, SUID/SGID, process management (`ps`, `systemctl`, `journalctl`).

- [🔗 OverTheWire: Bandit](https://overthewire.org/wargames/bandit/) - Hands-on Linux CLI wargame for beginners
- [🔗 TryHackMe: Learn Linux](https://tryhackme.com/room/zthlinux) - Linux fundamentals lab
- [🔗 TryHackMe: Linux PrivEsc](https://tryhackme.com/room/linuxprivesc) - Linux privilege escalation basics
- [🔗 GTFOBins](https://gtfobins.github.io/) - Unix binaries privilege escalation reference

### Windows Internals & Registry

NTFS permissions, Windows Registry, Services, Task Scheduler, UAC, and Sysinternals tools.

- [🔗 TryHackMe: Windows PrivEsc](https://tryhackme.com/room/windows10privesc) - Practical Windows 10 privilege escalation
- [🔗 TryHackMe: Windows PrivEsc Arena](https://tryhackme.com/room/windowsprivescarena) - Windows privilege escalation lab
- [🔗 LOLBAS Project](https://lolbas-project.github.io/) - Living Off The Land Windows binaries reference

### Active Directory Basics

Domains, Domain Controllers, Organizational Units (OUs), Group Policy Objects (GPO), users, and service accounts.

- [🔗 TryHackMe: Active Directory Basics](https://tryhackme.com/room/winadbasics) - Core Active Directory concepts
- [🔗 HackTricks: Active Directory Methodology](https://book.hacktricks.wiki/en/windows-hardening/active-directory-methodology/index.html) - AD enumeration and attack paths

### Virtualization & VMs

Setting up isolated virtual machines in VirtualBox, VMware, or KVM with host-only and NAT networking.

- [🔗 VirtualBox Documentation](https://www.virtualbox.org/wiki/Documentation) - Official VM setup and networking guide
- [🔗 Kali Linux VM Docs](https://www.kali.org/docs/virtualization/) - Running Kali safely in VirtualBox / VMware

## Computer Networking

How packets move across local and global networks—essential for both attacking and defending.

### OSI & TCP/IP Models

7-layer OSI vs 4-layer TCP/IP models, encapsulation, MAC addresses, ARP, and TCP 3-way handshake.

- [📝 DigitalOcean: Networking Basics](https://www.digitalocean.com/community/tutorials/an-introduction-to-networking-terminology-interfaces-and-protocols) - Clear introduction to networking terminology and protocols

### IPv4 / Subnetting & DNS

IPv4/IPv6 addressing, CIDR subnetting, DNS record types (`A`, `AAAA`, `CNAME`, `MX`, `TXT`), and DHCP.

- [🔗 Cloudflare: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/) - Visual guide to DNS resolution and records
- [🔗 Professor Messer: Network+ Subnetting](https://www.youtube.com/c/professormesser) - Free networking & subnetting lessons

### Core Protocols & Ports

HTTP/HTTPS (80/443), SSH (22), FTP (21), SMB (445), RDP (3389), LDAP (389/636), SMTP (25), SNMP (161).

- [🔗 TryHackMe: Basic Pentesting](https://tryhackme.com/room/basicpentestingjt) - Enumerating SMB, SSH, and web services
- [🔗 TryHackMe: Hydra](https://tryhackme.com/room/hydra) - Testing credentials across network protocols

### Firewalls, NAT & VPNs

Packet-filtering vs stateful firewalls, IDS vs IPS, DMZ architecture, NAT, and encrypted VPN tunnels.

- [🔗 TryHackMe: OpenVPN](https://tryhackme.com/room/openvpn) - Connecting to lab networks via OpenVPN
- [🔗 Cloudflare: What is a Firewall?](https://www.cloudflare.com/learning/security/what-is-a-firewall/) - Firewall types, NAT, and IDS/IPS overview

## Packet & Traffic Analysis

Inspecting live network traffic and probing open services.

### Wireshark & tcpdump

Capturing packets, applying display/capture filters, following TCP streams, and spotting anomalies.

- [🔗 Wireshark Documentation](https://www.wireshark.org/docs/) - Official packet capture & filter docs
- [🔗 CyberDefenders](https://cyberdefenders.org/) - Blue Team PCAP & traffic analysis challenges

### Network Diagnostics (nmap/curl)

Using `ping`, `traceroute`, `ss`/`netstat`, `dig`, `curl`, and `nmap` for service discovery and troubleshooting.

- [🔗 Nmap Reference Guide](https://nmap.org/book/man.html) - Official Nmap scanning & NSE documentation
- [🔗 TryHackMe: Nmap](https://tryhackme.com/room/rpnmap) - Network scanning & enumeration lab
- [🔗 TryHackMe: Sublist3r](https://tryhackme.com/room/rpsublist3r) - Subdomain enumeration lab

## Web & HTTP Basics

Understanding how browsers, servers, and APIs communicate over HTTP.

### HTTP Requests & Headers

Request methods (`GET`, `POST`, `PUT`, `DELETE`), status codes (`2xx`, `3xx`, `4xx`, `5xx`), and security headers.

- [📝 The Web in Depth (Hacker101)](https://www.hacker101.com/sessions/web_in_depth) - How HTTP and modern web apps work under the hood

### Cookies, Sessions & CORS

Cookie flags (`HttpOnly`, `Secure`, `SameSite`), server-side sessions, and Cross-Origin Resource Sharing (CORS).

- [🔗 MDN: Using HTTP Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies) - Cookie security flags and session handling
- [🔗 PortSwigger: CORS Vulnerabilities](https://portswigger.net/web-security/cors) - Interactive CORS security labs

## Logging & Monitoring

Knowing where security telemetry lives and how alerts are built.

### Linux & Windows Event Logs

Inspecting `/var/log/auth.log`, `syslog`, Windows Security/System logs, and Sysmon events.

- [🔗 Microsoft Sysinternals: Sysmon](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon) - Detailed Windows process and network logging
- [🔗 13Cubed YouTube](https://www.youtube.com/c/13cubed) - Windows Event Logs & DFIR deep dives

### SIEM & Log Correlation

Log aggregation, normalization, correlation rules, and alert triage in SIEM platforms.

- [🔗 Blue Team Labs Online](https://blueteamlabs.online/) - Hands-on SIEM & log investigation labs
- [🔗 Elastic Security Docs](https://www.elastic.co/guide/en/security/current/index.html) - SIEM detection rules and correlation basics

## Security Principles

Core mental models used across all security engineering and risk decisions.

### CIA Triad & AAA

Confidentiality, Integrity, Availability (CIA) and Authentication, Authorization, Accounting (AAA).

- [🔗 SANS CyberAces](https://www.sans.org/cyberaces/) - Free foundational courses on OS, networking, and security

### Least Privilege & Zero Trust

Minimum necessary access, separation of duties, defense in depth, and Zero Trust architecture.

- [🔗 NIST Zero Trust Architecture (SP 800-207)](https://csrc.nist.gov/publications/detail/sp/800-207/final) - Official Zero Trust principles

### Risk, Threats & CVSS

Distinguishing assets, threats, vulnerabilities, exploits, CVEs, and CVSS severity scoring.

- [🔗 FIRST CVSS Calculator](https://www.first.org/cvss/calculator/3.1) - Interactive CVSS v3.1 severity calculator
- [🔗 MITRE CVE Program](https://www.cve.org/) - Official Common Vulnerabilities and Exposures database

## Cryptography

Protecting data at rest, in transit, and verifying authenticity.

### Hashing & Salting

One-way cryptographic hashes (SHA-256, SHA-3), salting, and password hashing (`Argon2`, `bcrypt`, `PBKDF2`).

- [🔗 TryHackMe: Crack the Hash](https://tryhackme.com/room/crackthehash) - Identifying and cracking hashes
- [🔗 CyberChef](https://gchq.github.io/CyberChef/) - Encoding, hashing & encryption Swiss Army knife

### Symmetric (AES / ChaCha20)

Shared-key encryption, block vs stream ciphers, and authenticated encryption modes (AES-GCM).

- [🔗 CryptoHack](https://cryptohack.org/) - Interactive cryptography challenges (AES, block ciphers)

### Asymmetric (RSA / ECC)

Public/private key pairs, RSA, Elliptic Curve Cryptography (ECC), and Diffie-Hellman key exchange.

- [🔗 CryptoHack: Public-Key Crypto](https://cryptohack.org/courses/) - Hands-on RSA & Diffie-Hellman challenges

### PKI, X.509 & TLS

Certificate Authorities, X.509 certificates, digital signatures, and the TLS/HTTPS handshake.

- [🔗 Cloudflare: How Does TLS Work?](https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/) - Step-by-step TLS handshake breakdown

## Identity & Auth

Managing who users are and what they are allowed to access.

### RBAC, ABAC & MFA

Role-Based and Attribute-Based Access Control, plus Multi-Factor Authentication (TOTP, FIDO2/WebAuthn).

- [🔗 OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) - Best practices for auth & MFA

### OAuth 2.0, OIDC & SAML

Modern Single Sign-On (SSO), delegated authorization (OAuth 2.0), and identity federation (OIDC / SAML).

- [🔗 PortSwigger: OAuth 2.0 Authentication](https://portswigger.net/web-security/oauth) - OAuth flows and common misconfigurations

### Kerberos & JWT

Ticket-based enterprise authentication (Kerberos TGT/TGS) and stateless JSON Web Tokens (JWT).

- [🔗 JWT.io](https://jwt.io/) - Interactive JSON Web Token debugger and reference
- [🔗 PortSwigger: JWT Attacks](https://portswigger.net/web-security/jwt) - Free interactive JWT security labs

## Web & App Security

Common application vulnerabilities and how to prevent or test them.

### OWASP Top 10

Industry-standard awareness of the top 10 web application security risks.

- [🔗 OWASP Top 10 Project](https://owasp.org/www-project-top-ten/) - Official OWASP Top 10 reference
- [🔗 TryHackMe: OWASP Top 10](https://tryhackme.com/room/owasptop10) - Hands-on OWASP Top 10 room
- [🔗 TryHackMe: Juice Shop](https://tryhackme.com/room/owaspjuiceshop) - OWASP Juice Shop challenges
- [🔗 PortSwigger Web Security Academy](https://portswigger.net/web-security) - Free interactive labs for every web vulnerability

### Broken Access Control & IDOR

Insecure Direct Object References, horizontal/vertical privilege escalation, and missing server-side checks.

- [🔗 TryHackMe: Inclusion](https://tryhackme.com/room/inclusion) - Local File Inclusion (LFI) lab
- [🔗 TryHackMe: Overpass](https://tryhackme.com/room/overpass) - Broken authentication & privesc

### SQLi & Command Injection

Unsanitized input reaching SQL queries or OS shells, and parameterized query defenses.

- [🔗 TryHackMe: Injection](https://tryhackme.com/room/injection) - OS Command Injection lab
- [🔗 PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings) - Web & AppSec payload reference

### XSS, CSRF & CSP

Reflected/Stored/DOM XSS, Cross-Site Request Forgery, and Content Security Policy mitigations.

- [🔗 PortSwigger: Cross-Site Scripting (XSS)](https://portswigger.net/web-security/cross-site-scripting) - Interactive XSS labs
- [🔗 PortSwigger: CSRF](https://portswigger.net/web-security/csrf) - Interactive CSRF labs

### Burp Suite & Proxy Intercept

Intercepting, modifying, and replaying HTTP/HTTPS requests to test web and API endpoints.

- [🔗 PortSwigger: Getting Started with Burp Suite](https://portswigger.net/burp/documentation/desktop/getting-started) - Official Burp Suite guide
- [🔗 TryHackMe: Web Scanning](https://tryhackme.com/room/rpwebscanning) - Web enumeration & scanning lab

### Secure Coding Basics

Input validation, output encoding, dependency hygiene, and avoiding hardcoded secrets.

- [🔗 OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) - Developer-focused secure coding checklists

## Threat Frameworks

Standardized languages for describing attacker behavior and security posture.

### MITRE ATT&CK Matrix

Knowledge base of adversary tactics, techniques, and procedures (TTPs) from Initial Access to Impact.

- [🔗 MITRE ATT&CK](https://attack.mitre.org/) - Official ATT&CK matrix & techniques

### Cyber Kill Chain & NIST CSF

Lockheed Martin Kill Chain phases and the NIST Cybersecurity Framework (Identify, Protect, Detect, Respond, Recover).

- [🔗 NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) - Official NIST CSF documentation

## Incident Response

How teams detect, contain, and recover from security incidents.

### IOCs vs IOAs

Static Indicators of Compromise (IPs, file hashes, domains) vs behavioral Indicators of Attack.

- [🔗 CyberDefenders](https://cyberdefenders.org/) - Practice spotting IOCs in real PCAPs and disk images

### IR Lifecycle & Triage

Preparation, Detection & Analysis, Containment, Eradication & Recovery, and Post-Incident lessons learned.

- [🔗 NIST Computer Security Incident Handling Guide](https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final) - Standard IR lifecycle reference

## Scripting & Lab Practice

Automating tasks and building hands-on muscle memory in safe environments.

### Python for Security

Automating HTTP requests, log parsing, socket connections, and tooling scripts in Python.

- [🔗 TryHackMe: DevelPy](https://tryhackme.com/room/bsidesgtdevelpy) - Python exploitation & scripting lab
- [🔗 Automate the Boring Stuff with Python](https://automatetheboringstuff.com/) - Practical Python automation guide

### Bash Scripting

Pipes, `grep`, `awk`, `sed`, loops, and Linux automation.

- [🔗 TryHackMe: Tmux](https://tryhackme.com/room/rptmux) - Terminal multiplexing for faster CLI workflows
- [🔗 Bash Scripting Tutorial (Simplified)](https://www.youtube.com/playlist?list=PL7B7FA4E693D8E790) - Step-by-step Bash scripting

### PowerShell

Querying Windows services, registry keys, processes, and event logs.

- [🔗 Microsoft PowerShell Docs](https://learn.microsoft.com/en-us/powershell/) - Official PowerShell reference

### Git & Version Control

Tracking scripts, lab notes, and security tooling with Git and GitHub.

- [🔗 Git for Beginners](https://www.youtube.com/playlist?list=PLozRqGzj97d02YjR5JVqDwN2K0cAiT7VK) - Essential Git & GitHub workflow

### Home Lab (Kali / Ubuntu)

Running isolated attacker and target VMs on a host-only virtual network.

- [🔗 TryHackMe: Intro to Researching](https://tryhackme.com/room/introtoresearch) - Research methodology for security labs
- [🔗 Kali Linux Official Docs](https://www.kali.org/docs/) - Installation, tools, and lab configuration

### TryHackMe & Hack The Box

Guided and challenge-based labs for both offensive and defensive cybersecurity.

- [🔗 TryHackMe](https://tryhackme.com/about) - Guided beginner-to-advanced cybersecurity labs
- [🔗 TryHackMe: OpenVPN](https://tryhackme.com/room/openvpn) - Connect to the TryHackMe VPN
- [🔗 TryHackMe: Crash Course Pentesting](https://tryhackme.com/room/ccpentesting) - Pentesting basics
- [🔗 TryHackMe: Basic Pentesting](https://tryhackme.com/room/basicpentestingjt) - Web, SMB & privesc
- [🔗 TryHackMe: Kenobi](https://tryhackme.com/room/kenobi) - Samba, ProFTPD & SUID privesc
- [🔗 TryHackMe: Pickle Rick](https://tryhackme.com/room/picklerick) - Beginner web-to-root CTF
- [🔗 Hack The Box](https://www.hackthebox.com/) - Hands-on pentesting and defense labs
- [🔗 Blue Team Labs Online](https://blueteamlabs.online/) - SOC, DFIR & defensive labs

### PicoCTF & OverTheWire

Beginner-friendly Capture The Flag (CTF) puzzles covering Linux, crypto, forensics, and web.

- [🔗 PicoCTF](https://picoctf.org/) - Beginner-friendly Capture The Flag challenges

### PortSwigger Web Academy

Free interactive labs and explanations for web and API security.

- [🔗 PortSwigger Web Security Academy](https://portswigger.net/web-security) - Free interactive web security labs

