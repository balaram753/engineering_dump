# Cybersecurity — Common Foundations Roadmap

> **Interactive Visual Roadmap:** Explore the self-hosted interactive map in [visualizer/](./visualizer/) ([live on GitHub Pages](https://balaram753.github.io/engineering_dump/CSE/CyberSecurity/Common/visualizer/)) — UI adapted with credit from [m3y54m/Embedded-Engineering-Roadmap](https://github.com/m3y54m/Embedded-Engineering-Roadmap) (CC BY-SA 4.0).
>
> The **universal foundation** required across **every Cybersecurity role and domain** (Red Team / Pentesting, Blue Team / SOC, AppSec, Cloud Security, DFIR, and GRC). Master these first before specializing into a role.

---

## Table of Contents

- [Phase 1: Operating Systems & Command Line](#phase-1-operating-systems--command-line)
- [Phase 2: Computer Networking & Packet Analysis](#phase-2-computer-networking--packet-analysis)
- [Phase 3: Core Security Concepts & Frameworks](#phase-3-core-security-concepts--frameworks)
- [Phase 4: Cryptography Fundamentals](#phase-4-cryptography-fundamentals)
- [Phase 5: Identity, Authentication & Access Control](#phase-5-identity-authentication--access-control)
- [Phase 6: Web, Application & OWASP Basics](#phase-6-web-application--owasp-basics)
- [Phase 7: Scripting & Automation](#phase-7-scripting--automation)
- [Phase 8: Logging, Monitoring & Incident Basics](#phase-8-logging-monitoring--incident-basics)
- [Phase 9: Lab Setup & Practice Platforms](#phase-9-lab-setup--practice-platforms)
- [Where to Branch Next (Role Pathways)](#where-to-branch-next-role-pathways)
- [Recommended Learning Resources](#recommended-learning-resources)

---

## Phase 1: Operating Systems & Command Line

- [ ] **Linux Fundamentals:** Filesystem hierarchy (`/etc`, `/var`, `/proc`, `/home`), users/groups, `chmod` / `chown`, SUID/SGID
- [ ] **Linux CLI & Process Management:** `ps`, `top`/`htop`, `systemctl`, `cron`, `journalctl`, package managers
- [ ] **Windows Fundamentals:** File system (NTFS), Registry, Services, Task Scheduler, UAC
- [ ] **Active Directory Basics:** Domains, Domain Controllers, OUs, Group Policy (GPO), Users & Groups
- [ ] **Virtualization:** Running VMs safely in VirtualBox / VMware / KVM, snapshots & host-only/NAT networking

---

## Phase 2: Computer Networking & Packet Analysis

- [ ] **Models & Addressing:** OSI 7-Layer & TCP/IP models, IPv4/IPv6, Subnetting & CIDR, MAC & ARP
- [ ] **Core Protocols & Ports:** DNS, DHCP, HTTP/HTTPS, SSH, FTP, SMB, RDP, SMTP, LDAP, SNMP
- [ ] **Transport Layer:** TCP 3-way handshake, flags (`SYN`, `ACK`, `FIN`, `RST`), UDP vs TCP
- [ ] **Network Infrastructure:** Routers, Switches, VLANs, NAT, Proxies, VPNs, Load Balancers
- [ ] **Network Security Devices:** Packet-filtering vs Stateful Firewalls, IDS vs IPS, WAF, DMZ
- [ ] **Packet Analysis:** Capturing & filtering traffic with **Wireshark** and `tcpdump`
- [ ] **CLI Diagnostics:** `ping`, `traceroute`, `netstat` / `ss`, `nslookup` / `dig`, `curl`, `nmap` basics

---

## Phase 3: Core Security Concepts & Frameworks

- [ ] **Security Triad & Principles:** CIA Triad (Confidentiality, Integrity, Availability), AAA (AuthN, AuthZ, Accounting)
- [ ] **Design Principles:** Least Privilege, Separation of Duties, Defense in Depth, Zero Trust, Fail-Safe Defaults
- [ ] **Risk Concepts:** Asset, Threat, Vulnerability, Exploit, Risk, Attack Surface
- [ ] **Threat Models & Frameworks:** Cyber Kill Chain, **MITRE ATT&CK** Matrix, NIST Cybersecurity Framework (CSF)
- [ ] **Vulnerability Management:** CVEs, CVSS scoring, Patch Management, Security Advisories

---

## Phase 4: Cryptography Fundamentals

- [ ] **Encoding vs Hashing vs Encryption:** Base64/Hex vs SHA-256 vs AES (never confuse them!)
- [ ] **Symmetric Encryption:** AES, ChaCha20, Block vs Stream ciphers, Modes (CBC, GCM)
- [ ] **Asymmetric Encryption:** RSA, Elliptic Curve Cryptography (ECC), Diffie-Hellman key exchange
- [ ] **Hashing & Password Storage:** SHA-2/SHA-3, Salting, Key Stretching (`bcrypt`, `Argon2`, `PBKDF2`)
- [ ] **Integrity & Trust:** HMAC, Digital Signatures, PKI, Certificate Authorities (CA), X.509 Certificates
- [ ] **Transport Security:** TLS/SSL handshake and HTTPS

---

## Phase 5: Identity, Authentication & Access Control

- [ ] **Access Control Models:** DAC, MAC, RBAC (Role-Based), ABAC (Attribute-Based)
- [ ] **Multi-Factor Authentication (MFA):** TOTP, FIDO2/WebAuthn, Push/Hardware keys
- [ ] **Modern Auth Protocols:** SSO, OAuth 2.0, OpenID Connect (OIDC), SAML 2.0
- [ ] **Enterprise Auth:** Kerberos (tickets, TGT, TGS) & NTLM basics
- [ ] **Session Management:** Cookies (`HttpOnly`, `Secure`, `SameSite`), Server Sessions vs JWT

---

## Phase 6: Web, Application & OWASP Basics

- [ ] **How the Web Works:** DNS resolution, HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), Status codes, Headers, CORS
- [ ] **OWASP Top 10 Awareness:**
  - Broken Access Control (IDOR / Privilege Escalation)
  - Cryptographic Failures
  - Injection (SQLi, Command Injection)
  - Insecure Design & Security Misconfiguration
  - Authentication Failures & SSRF
- [ ] **Client-Side Basics:** HTML/JS DOM, Cross-Site Scripting (XSS), CSRF, Content Security Policy (CSP)
- [ ] **Proxying Traffic:** Intercepting and inspecting HTTP/HTTPS requests with **Burp Suite** or OWASP ZAP

---

## Phase 7: Scripting & Automation

- [ ] **Python:** File/JSON parsing, `requests` for HTTP, `socket` basics, automating repetitive tasks
- [ ] **Bash Scripting:** Pipes, `grep`, `awk`, `sed`, loops, automating Linux checks
- [ ] **PowerShell:** Cmdlets, pipeline, querying Windows logs/services
- [ ] **Version Control:** Git & GitHub basics

---

## Phase 8: Logging, Monitoring & Incident Basics

- [ ] **Log Sources:** Linux (`/var/log/auth.log`, `syslog`), Windows Event Logs (Security, System, Sysmon), Web Server & Firewall logs
- [ ] **SIEM Concepts:** Log aggregation, parsing, correlation rules, alerting
- [ ] **Indicators:** IOCs (IPs, Hashes, Domains) vs IOAs (Behaviors)
- [ ] **Incident Response Lifecycle:** Preparation → Detection & Analysis → Containment → Eradication & Recovery → Post-Incident

---

## Phase 9: Lab Setup & Practice Platforms

- [ ] Set up an isolated home lab (Kali Linux / Ubuntu VM + target VMs on host-only network)
- [ ] Complete beginner Linux & networking rooms on **TryHackMe**
- [ ] Solve introductory CTF challenges on **PicoCTF** and **OverTheWire (Bandit)**
- [ ] Practice web fundamentals on **PortSwigger Web Security Academy**

---

## Where to Branch Next (Role Pathways)

Once you finish the **Common** roadmap above, pick your specialization:

| Role / Domain | Focus After Common |
| :--- | :--- |
| **Red Team / Penetration Tester** | Enumeration, Exploitation, Active Directory Attacks, Privilege Escalation, Web/API Pentesting |
| **Blue Team / SOC Analyst** | SIEM (Splunk/ELK), Threat Hunting, Packet & Log Triage, EDR, Incident Response |
| **Application Security (AppSec)** | Secure Code Review, SAST/DAST, Threat Modeling, Deep Web/API Exploitation |
| **Cloud Security** | AWS/Azure/GCP IAM, VPC/Network Security, Containers/Kubernetes, IaC Scanning |
| **DFIR & Malware Analysis** | Disk & Memory Forensics, Reverse Engineering (Ghidra/x64dbg), Threat Intelligence |
| **GRC (Governance, Risk & Compliance)** | ISO 27001, SOC 2, NIST, Risk Assessments, Security Audits & Policies |

---

## Recommended Learning Resources

### TryHackMe — 40 Hands-On Learning Labs (Levels 1–5)

#### Level 01: Introduction
- [ ] [OpenVPN](https://tryhackme.com/room/openvpn) — Connect to the TryHackMe VPN
- [ ] [Welcome](https://tryhackme.com/jr/welcome) — Platform walkthrough
- [ ] [Intro to Researching](https://tryhackme.com/room/introtoresearch) — Research methodology for security
- [ ] [Learn Linux](https://tryhackme.com/room/zthlinux) — Linux fundamentals
- [ ] [Crash Course Pentesting](https://tryhackme.com/room/ccpentesting) — Pentesting basics

#### Level 02: Essential Tooling
- [ ] [Tmux](https://tryhackme.com/room/rptmux) — Terminal multiplexer
- [ ] [Nmap](https://tryhackme.com/room/rpnmap) — Network scanning & enumeration
- [ ] [Web Scanning](https://tryhackme.com/room/rpwebscanning) — Nikto & OWASP ZAP basics
- [ ] [Sublist3r](https://tryhackme.com/room/rpsublist3r) — Subdomain enumeration
- [ ] [Metasploit](https://tryhackme.com/room/rpmetasploit) — Exploitation framework basics
- [ ] [Hydra](https://tryhackme.com/room/hydra) — Brute-force & credential testing
- [ ] [Linux PrivEsc](https://tryhackme.com/room/linuxprivesc) — Linux privilege escalation

#### Level 03: Crypto & Hashes
- [ ] [Crack the Hash](https://tryhackme.com/room/crackthehash) — Identifying and cracking hashes
- [ ] [Agent Sudo](https://tryhackme.com/room/agentsudoctf) — Enumeration, hash cracking & stego
- [ ] [The Cod Caper](https://tryhackme.com/room/thecodcaper) — Guided Linux box
- [ ] [Ice](https://tryhackme.com/room/ice) — Windows exploitation & Mimikatz basics
- [ ] [Lazy Admin](https://tryhackme.com/room/lazyadmin) — Easy Linux CTF
- [ ] [Basic Pentesting](https://tryhackme.com/room/basicpentestingjt) — Web, SMB, brute-force & privesc

#### Level 04: Web Security
- [ ] [OWASP Top 10](https://tryhackme.com/room/owasptop10) — Core web vulnerabilities
- [ ] [Inclusion](https://tryhackme.com/room/inclusion) — Local File Inclusion (LFI)
- [ ] [Injection](https://tryhackme.com/room/injection) — OS Command Injection
- [ ] [Vulnversity](https://tryhackme.com/room/vulnversity) — Recon, upload bypass & privesc
- [ ] [Overpass](https://tryhackme.com/room/overpass) — Web, broken auth & cron privesc
- [ ] [Juice Shop](https://tryhackme.com/room/owaspjuiceshop) — OWASP Juice Shop challenges
- [ ] [Ignite](https://tryhackme.com/room/ignite) — Fuel CMS RCE & privesc
- [ ] [Year of the Rabbit](https://tryhackme.com/room/yearoftherabbit) — Enumeration & web exploitation
- [ ] [DevelPy](https://tryhackme.com/room/bsidesgtdevelpy) — Python exploitation & privesc
- [ ] [Jack of All Trades](https://tryhackme.com/room/jackofalltrades) — Multi-stage web & Linux CTF
- [ ] [Bolt](https://tryhackme.com/room/bolt) — Bolt CMS exploitation

#### Level 05: Privilege Escalation
- [ ] [Sudo Security Bypass](https://tryhackme.com/room/sudovulnsbypass) — CVE-2019-14287
- [ ] [Sudo Buffer Overflow](https://tryhackme.com/room/sudovulnsbof) — CVE-2019-18634
- [ ] [Windows PrivEsc Arena](https://tryhackme.com/room/windowsprivescarena) — Windows privilege escalation techniques
- [ ] [Linux PrivEsc Arena](https://tryhackme.com/room/linuxprivescarena) — Linux privilege escalation techniques
- [ ] [Windows PrivEsc](https://tryhackme.com/room/windows10privesc) — Practical Windows 10 privesc
- [ ] [Blaster](https://tryhackme.com/room/blaster) — Windows RDP & CVE privesc
- [ ] [Kenobi](https://tryhackme.com/room/kenobi) — Samba, ProFTPD & SUID path hijacking
- [ ] [Capture the Flag](https://tryhackme.com/room/c4ptur3th3f14g) — Encoding, hashes & steganography
- [ ] [Pickle Rick](https://tryhackme.com/room/picklerick) — Beginner web-to-root CTF

---

### Interactive Practice Platforms (All Roles)
- [TryHackMe](https://tryhackme.com/about) — Guided beginner-to-advanced cybersecurity labs (Red & Blue Team)
- [PicoCTF](https://picoctf.org/) — Beginner-friendly Capture The Flag challenges
- [Hack The Box](https://www.hackthebox.com/) — Hands-on pentesting, sherlocks & defense labs
- [PortSwigger Web Security Academy](https://portswigger.net/web-security) — Free interactive labs for web & API security
- [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/) — Linux CLI & security wargame
- [Blue Team Labs Online](https://blueteamlabs.online/) — SOC, DFIR, and defensive investigation labs
- [CyberDefenders](https://cyberdefenders.org/) — Blue Team CTF & PCAP/log analysis challenges

### Frameworks, Standards & Reference Docs
- [MITRE ATT&CK](https://attack.mitre.org/) — Adversary tactics, techniques & procedures (TTPs)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/) — Standard awareness document for web app security
- [NIST Cybersecurity Framework (CSF)](https://www.nist.gov/cyberframework) — Risk management & security controls framework
- [Wireshark Documentation](https://www.wireshark.org/docs/) — Packet capture & display filter reference
- [Nmap Reference Guide](https://nmap.org/book/man.html) — Official Nmap scanning & NSE documentation

### Essential Cheat Sheets & Utilities
- [CyberChef](https://gchq.github.io/CyberChef/) — Encoding, hashing, encryption & data decoding Swiss Army knife
- [GTFOBins](https://gtfobins.github.io/) — Unix binaries that can be used to bypass local security restrictions
- [LOLBAS](https://lolbas-project.github.io/) — Living Off The Land Binaries, Scripts & Libraries (Windows)
- [HackTricks](https://book.hacktricks.wiki/) — Pentesting & security methodology encyclopedia
- [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings) — Methodology & payload reference for web/appsec

### Networking & Core Foundations
- [DigitalOcean: Networking Basics](https://www.digitalocean.com/community/tutorials/an-introduction-to-networking-terminology-interfaces-and-protocols)
- [SANS CyberAces](https://www.sans.org/cyberaces/) — Free foundational courses (OS, Networking, System Admin)
- [The Web in Depth (Hacker101)](https://www.hacker101.com/sessions/web_in_depth)

### YouTube Channels
- [Professor Messer](https://www.youtube.com/c/professormesser) — CompTIA Security+ & Network+ fundamentals
- [David Bombal](https://www.youtube.com/c/DavidBombal) — Networking, Linux, and cybersecurity
- [The Cyber Mentor](https://www.youtube.com/c/TheCyberMentor) — Practical ethical hacking & career advice
- [HackerSploit](https://www.youtube.com/c/HackerSploit) — Linux, pentesting, and blue/red team tutorials
- [LiveOverflow](https://www.youtube.com/c/LiveOverflow) — Deep-dive security concepts & CTFs
- [13Cubed](https://www.youtube.com/c/13cubed) — Digital forensics & incident response (DFIR)

---

*Happy Learning!*

