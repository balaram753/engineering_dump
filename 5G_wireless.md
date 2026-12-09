# 5G & Wireless Communications Roadmap

A structured roadmap and resource hub for ECE students exploring **Wireless Communications, 4G LTE, 5G New Radio (NR), Core Networks (5GC), Open-RAN, and SDR Experimentation**.

> **Final Goal:** Understand how wireless bits travel from baseband signal processing (OFDM, MIMO, LDPC) through the 5G protocol stack (PHY/MAC/RLC/PDCP/RRC) to the 5G Core—and test it with open-source stacks.

---

## Table of Contents

- [Phase 1: Wireless & Signal Processing Foundations](#phase-1-wireless--signal-processing-foundations)
- [Phase 2: 4G LTE to 5G NR Evolution](#phase-2-4g-lte-to-5g-nr-evolution)
- [Phase 3: 5G NR Physical Layer (PHY)](#phase-3-5g-nr-physical-layer-phy)
- [Phase 4: Layer 2 & Layer 3 Protocol Stack](#phase-4-layer-2--layer-3-protocol-stack)
- [Phase 5: 5G Architecture, Core Network & Open-RAN](#phase-5-5g-architecture-core-network--open-ran)
- [Core Study Notes: The 5 Pillars of 5G](#core-study-notes-the-5-pillars-of-5g)
  - [1. 5G Architecture and Core Network](#1-5g-architecture-and-core-network)
  - [2. OFDM and 5G NR](#2-ofdm-and-5g-nr)
  - [3. Massive MIMO and Beamforming](#3-massive-mimo-and-beamforming)
  - [4. RF and Antenna Fundamentals](#4-rf-and-antenna-fundamentals)
  - [5. mmWave Propagation](#5-mmwave-propagation)
- [Key 3GPP 38-Series Specifications](#key-3gpp-38-series-specifications)
- [Open-Source 5G Stacks & Simulation Tools](#open-source-5g-stacks--simulation-tools)
- [Recommended Learning Resources](#recommended-learning-resources)
- [Hands-On Projects](#hands-on-projects)

---

## Phase 1: Wireless & Signal Processing Foundations

- [ ] Signals & Systems (Fourier Transform, Sampling, LTI Systems)
- [ ] Digital Modulation (BPSK, QPSK, 16-QAM, 64-QAM, 256-QAM)
- [ ] Wireless Channel Characteristics (Path Loss, Shadowing, Multipath Fading, Doppler)
- [ ] Channel Capacity, SNR, SINR & Link Budget
- [ ] Multiplexing & Multiple Access (FDMA, TDMA, CDMA, OFDMA, SC-FDMA)
- [ ] OFDM Fundamentals (Subcarriers, Cyclic Prefix, IFFT/FFT, PAPR)
- [ ] Error Control Coding (CRC, Convolutional, Turbo, LDPC, Polar Codes)
- [ ] Antenna & RF Basics (Gain, Radiation Pattern, Friis Equation, FR1 vs FR2 mmWave)

---

## Phase 2: 4G LTE to 5G NR Evolution

- [ ] 5G Use Cases: eMBB, URLLC & mMTC
- [ ] Frequency Ranges: FR1 (Sub-6 GHz) vs FR2 (mmWave)
- [ ] Non-Standalone (NSA / EN-DC) vs Standalone (SA) Deployment
- [ ] 3GPP Releases Overview (Rel-15, Rel-16, Rel-17, Rel-18 / 5G-Advanced)

---

## Phase 3: 5G NR Physical Layer (PHY)

- [ ] Flexible Numerology ($\mu = 0, 1, 2, 3, 4$) & Subcarrier Spacing (15–240 kHz)
- [ ] Frame Structure, Slots, Mini-Slots & Resource Grid (PRB, RE)
- [ ] Waveforms: CP-OFDM & DFT-s-OFDM (Transform Precoding)
- [ ] Bandwidth Parts (BWP) & Carrier Aggregation
- [ ] Synchronization & Initial Access (SS/PBCH Block, PSS, SSS, RACH)
- [ ] Control & Data Channels (PDCCH/CORESET/DCI, PDSCH, PUCCH/UCI, PUSCH)
- [ ] Reference Signals (DMRS, CSI-RS, PTRS, SRS)
- [ ] Massive MIMO, Precoding & Beam Management (Beam Sweeping & Selection)
- [ ] HARQ & Dynamic vs Semi-Persistent Scheduling (SPS)

---

## Phase 4: Layer 2 & Layer 3 Protocol Stack

- [ ] **MAC (TS 38.321):** Logical/Transport Channel Mapping, Scheduling, Random Access, DRX
- [ ] **RLC (TS 38.322):** TM, UM, AM Modes, Segmentation & ARQ
- [ ] **PDCP (TS 38.323):** Header Compression (ROHC), Ciphering & Integrity Protection
- [ ] **SDAP:** QoS Flow to DRB Mapping
- [ ] **RRC (TS 38.331):** RRC Idle, RRC Inactive, RRC Connected, Mobility & Handover

---

## Phase 5: 5G Architecture, Core Network & Open-RAN

- [ ] NG-RAN Architecture (gNB, CU/DU Split via F1AP, NGAP, XnAP)
- [ ] Service-Based Architecture (SBA) in 5G Core (5GC)
- [ ] Core Network Functions: AMF, SMF, UPF, UDM, AUSF, NRF, NSSF
- [ ] Network Slicing (NSSAI / S-NSSAI) & End-to-End QoS
- [ ] Open-RAN (O-RAN) Overview: Split 7.2x, eCPRI, Near-RT & Non-RT RIC
- [ ] Private 5G & Non-Terrestrial Networks (NTN) Basics

---

## Key 3GPP 38-Series Specifications

You can browse and download all official 5G NR standards on the [3GPP Specifications Portal (38 Series)](https://www.3gpp.org/specifications-technologies/specifications-by-series):

| Spec | Focus Area |
| :--- | :--- |
| **TS 38.101 / 38.104** | UE & Base Station RF Transmission and Reception (FR1 / FR2) |
| **TS 38.211 – 38.215** | Physical Layer: Channels, Modulation, Coding, Control & Data Procedures |
| **TS 38.300** | NR & NG-RAN Overall Description (Architecture & Functional Splits) |
| **TS 38.321 / 322 / 323** | Layer 2 Protocols: MAC, RLC, and PDCP |
| **TS 38.331** | Layer 3 Protocol: Radio Resource Control (RRC) |
| **TS 38.401 / 413 / 473** | NG-RAN Interfaces: Architecture, NGAP, and F1AP (CU/DU) |

---

## Open-Source 5G Stacks & Simulation Tools

| Tool / Project | Purpose | Link |
| :--- | :--- | :--- |
| **srsRAN Project** | O-RAN-native 5G CU/DU gNodeB in modern C++ (x86/ARM + SDR) | [srsran/srsRAN_Project](https://github.com/srsran/srsRAN_Project) |
| **OpenAirInterface (OAI)** | Full 3GPP-compliant 5G RAN (`gNB`, `nr-UE`) & 5G Core (`OAI-CN5G`) | [OPENAIRINTERFACE](https://github.com/OPENAIRINTERFACE) |
| **Open5GS** | Open-source C implementation of 5GC & EPC (pairs well with srsRAN) | [open5gs/open5gs](https://github.com/open5gs/open5gs) |
| **MATLAB / Python** | Baseband OFDM, MIMO & channel modeling (NumPy / SciPy / Sionna) | — |
| **Wireshark** | Inspecting NGAP, F1AP, RRC, NAS & MAC packet captures (PCAPs) | — |

---

## Recommended Learning Resources

- **Best Visual 5G Reference:** [ShareTechnote 5G/NR Portal](https://www.sharetechnote.com/) — Detailed breakdowns of 5G PHY, MAC, RRC, Frame Structure, Beam Management, and 5GC call flows.
- **Official Standards:** [3GPP Specifications by Series (38-Series)](https://www.3gpp.org/specifications-technologies/specifications-by-series)
- **Signals & Systems Foundation:** [Signals and Systems Playlist (Neso Academy)](https://www.youtube.com/watch?v=s8rsR_TStaA&list=PLBlnK6fEyqRhG6s3jYIU48CqsT5cyiDTO)
- **Network Analysis & Protocols:** [Computer Networks (Neso Academy)](https://youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx)

---

## Hands-On Projects

- [ ] Simulate QPSK / 16-QAM + OFDM with Cyclic Prefix over an AWGN/Multipath channel in Python or MATLAB
- [ ] Decode and analyze a 5G NR Initial Attach / RACH / RRC Setup PCAP trace in Wireshark
- [ ] Deploy a simulated 5G Standalone (SA) gNB + 5G Core locally using Docker with OpenAirInterface or srsRAN + Open5GS
- [ ] Implement a 5G NR Resource Grid & Numerology calculator script in Python

---

*Happy Learning!*

