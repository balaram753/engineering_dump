# VLSI & Hardware Design Roadmap

A structured roadmap for ECE students covering the **3 core VLSI streams — Digital, Analog, and Mixed-Signal** — along with **PCB Design** as a separate hardware engineering stream.

> **Interactive Visual Roadmap:** Explore the self-hosted interactive map in [vlsi-roadmap/](./vlsi-roadmap/) (UI adapted with credit from [m3y54m/Embedded-Engineering-Roadmap](https://github.com/m3y54m/Embedded-Engineering-Roadmap), CC BY-SA 4.0).
>
> **Final Goal:** Master semiconductor & circuit fundamentals, HDL/verification/timing or analog/mixed-signal design, industry EDA tools, and build portfolio-ready chip/board projects.

---

## Table of Contents

- [Overview of Streams](#overview-of-streams)
- [Stream 1: Digital VLSI (Major Track)](#stream-1-digital-vlsi-major-track)
  - [1.1 Digital Electronics](#11-digital-electronics)
  - [1.2 Verilog HDL](#12-verilog-hdl)
  - [1.3 SystemVerilog & Verification](#13-systemverilog--verification)
  - [1.4 Static Timing Analysis (STA)](#14-static-timing-analysis-sta)
  - [1.5 RTL-to-GDSII & Physical Design](#15-rtl-to-gdsii--physical-design)
- [Stream 2: Analog VLSI](#stream-2-analog-vlsi)
  - [2.1 Semiconductor Physics & Transistors](#21-semiconductor-physics--transistors)
  - [2.2 Analog Circuit Design](#22-analog-circuit-design)
  - [2.3 Analog Layout](#23-analog-layout)
- [Stream 3: Mixed-Signal VLSI](#stream-3-mixed-signal-vlsi)
- [Separate Stream: PCB Design](#separate-stream-pcb-design)
- [EDA & Hardware Tools](#eda--hardware-tools)
- [Hands-On Projects](#hands-on-projects)
- [Recommended Learning Resources](#recommended-learning-resources)
- [Daily Study Schedule](#daily-study-schedule)

---

## Overview of Streams

| Stream | Core Focus | Key Skills |
| :--- | :--- | :--- |
| **Digital VLSI** | Logic design, RTL coding, verification & timing | Digital Electronics, Verilog, SystemVerilog, UVM, STA, Physical Design |
| **Analog VLSI** | Transistor-level continuous-time circuits | MOSFET/BJT Physics, Amplifiers, Current Mirrors, Op-Amps, Analog Layout |
| **Mixed-Signal VLSI** | Bridging analog & digital on a single chip | ADC/DAC, PLLs, Comparators, Bandgap References, Mixed-Signal Verification |
| **PCB Design** *(Separate Stream)* | Board-level hardware & manufacturable layouts | Schematics, Footprints, Stackup, Routing, SI/PI, DRC, Gerber Generation |

---

## Stream 1: Digital VLSI (Major Track)

### 1.1 Digital Electronics

- [ ] Number Systems & Binary Codes (Gray, BCD, 2's Complement)
- [ ] Boolean Algebra & Karnaugh Maps (K-Maps)
- [ ] Logic Gates & CMOS Inverter Characteristics (VTC, Noise Margin, Power)
- [ ] Combinational Circuits (Mux, Demux, Encoders, Decoders, Adders, Comparators)
- [ ] Sequential Circuits (Latches vs Flip-Flops: SR, JK, D, T)
- [ ] Setup Time, Hold Time, Propagation Delay & Metastability
- [ ] Registers, Shift Registers & Counters (Ring, Johnson, Ripple, Synchronous)
- [ ] Finite State Machines (FSM — Mealy vs Moore, State Encoding)
- [ ] Memory Basics (SRAM, DRAM, ROM, FIFO)

### 1.2 Verilog HDL

- [ ] Verilog Modeling Styles (Gate-Level, Dataflow, Behavioral)
- [ ] Data Types (`wire`, `reg`, `integer`, Vectors, Arrays)
- [ ] Blocking (`=`) vs Non-Blocking (`<=`) Assignments
- [ ] `always` Blocks (Combinational vs Sequential Sensitivity Lists)
- [ ] Parameterized Modules & `generate` Blocks
- [ ] Tasks, Functions & System Tasks (`$display`, `$monitor`, `$finish`)
- [ ] Writing Self-Checking Testbenches
- [ ] Synthesizable vs Non-Synthesizable Constructs
- [ ] Coding FSMs, FIFOs, UART/SPI Controllers in Verilog

### 1.3 SystemVerilog & Verification

- [ ] SystemVerilog Data Types (`logic`, `bit`, `enum`, `struct`, `union`)
- [ ] Dynamic Arrays, Associative Arrays & Queues
- [ ] Interfaces & Modports
- [ ] Object-Oriented Programming (Classes, Inheritance, Polymorphism)
- [ ] Constrained Randomization (`rand`, `randc`, `constraint`)
- [ ] Functional Coverage (`covergroup`, `coverpoint`, Cross Coverage)
- [ ] SystemVerilog Assertions (SVA — Immediate & Concurrent)
- [ ] Verification Architecture (Generator, Driver, Monitor, Scoreboard)
- [ ] UVM Basics (Test, Env, Agent, Sequencer, Driver, Monitor)

### 1.4 Static Timing Analysis (STA)

- [ ] Timing Paths (Reg-to-Reg, In-to-Reg, Reg-to-Out, In-to-Out)
- [ ] Clock Characteristics (Period, Duty Cycle, Skew, Jitter, Latency)
- [ ] Setup & Hold Time Equations and Slack Calculation
- [ ] Clock Domain Crossing (CDC) & Synchronizers (2-FF, Async FIFO)
- [ ] Multi-Cycle Paths & False Paths
- [ ] PVT Corners (Process, Voltage, Temperature) & OCV / AOCV / POCV
- [ ] Crosstalk, Signal Integrity & Fixing Timing Violations

### 1.5 RTL-to-GDSII & Physical Design

- [ ] Logic Synthesis & Constraints (SDC Files)
- [ ] Design for Testability (DFT — Scan Chains, ATPG, BIST)
- [ ] Floorplanning & Power Planning (IR Drop, Electromigration)
- [ ] Placement & Clock Tree Synthesis (CTS)
- [ ] Routing & Physical Verification (DRC, LVS, Antenna Effect)

---

## Stream 2: Analog VLSI

### 2.1 Semiconductor Physics & Transistors

- [ ] PN Junctions, Diodes & Depletion Region
- [ ] BJT Fundamentals (NPN/PNP, Regions of Operation, Early Effect)
- [ ] MOSFET Physics (NMOS, PMOS, Threshold Voltage, Channel Length Modulation)
- [ ] Operating Regions (Cutoff, Triode/Linear, Saturation)
- [ ] Small-Signal & Large-Signal Models ($g_m$, $r_o$, Parasitic Capacitances)
- [ ] Short-Channel Effects & Subthreshold Conduction
- [ ] CMOS Fabrication & Scaling Concepts

### 2.2 Analog Circuit Design

- [ ] Single-Stage Amplifiers (Common Source, Common Gate, Source Follower)
- [ ] Cascode Amplifiers & Gain Boosting
- [ ] Differential Amplifiers & Common-Mode Rejection Ratio (CMRR)
- [ ] Current Mirrors (Simple, Cascode, Wilson) & Biasing Circuits
- [ ] Frequency Response (Poles, Zeros, Miller Effect, Bode Plots)
- [ ] Feedback Topologies & Stability (Phase Margin, Gain Margin, Compensation)
- [ ] Operational Amplifiers (Two-Stage Op-Amp, Folded Cascode, Slew Rate)
- [ ] Noise Analysis (Thermal, Flicker/$1/f$ Noise)

### 2.3 Analog Layout

- [ ] Stick Diagrams & Euler Paths
- [ ] Matching Techniques (Common-Centroid, Interdigitation, Dummy Devices)
- [ ] Guard Rings, Latch-Up Prevention & Well Proximity
- [ ] Parasitic Extraction (PEX) & Post-Layout Simulation
- [ ] DRC & LVS Debugging

---

## Stream 3: Mixed-Signal VLSI

*(Combines Analog precision with Digital logic and timing)*

- [ ] Sampling Theorem, Quantization Noise & Aliasing
- [ ] Comparators (Static, Dynamic / Latched, Kickback Noise, Offset Cancellation)
- [ ] Sample-and-Hold / Track-and-Hold Circuits
- [ ] Digital-to-Analog Converters (DAC — R-2R Ladder, Current-Steering, Charge-Redistribution)
- [ ] Analog-to-Digital Converters (ADC — Flash, SAR, Pipeline, Sigma-Delta $\Sigma\Delta$)
- [ ] Voltage References (Bandgap Reference, PTAT/CTAT)
- [ ] Phase-Locked Loops (PLL — PFD, Charge Pump, Loop Filter, VCO, Divider)
- [ ] Mixed-Signal Layout Isolation (Substrate Noise, Separate Analog/Digital Supplies)
- [ ] Mixed-Signal Co-Simulation (SPICE + Verilog-AMS / Real Number Modeling)

---

## Separate Stream: PCB Design

*(Board-level hardware engineering, distinct from on-chip IC design)*

- [ ] Electronic Components, Packages & Datasheets (SMD vs Through-Hole)
- [ ] Schematic Capture & Net Naming Conventions
- [ ] Creating Custom Symbols & Footprints (IPC Standards)
- [ ] Component Placement & Mechanical Constraints
- [ ] Layer Stackup (2-Layer, 4-Layer, Power & Ground Planes)
- [ ] Trace Width, Current Carrying Capacity & Via Sizing
- [ ] High-Speed Routing Basics (Differential Pairs, Length Matching, Controlled Impedance)
- [ ] Decoupling Capacitors, Power Integrity & EMI/EMC Reduction
- [ ] Design Rule Check (DRC) & Electrical Rule Check (ERC)
- [ ] Generating Manufacturing Files (Gerber, Drill, BOM, Pick-and-Place)

---

## EDA & Hardware Tools

| Category | Tools |
| :--- | :--- |
| **Digital Simulation & HDL** | ModelSim / QuestaSim, Icarus Verilog (`iverilog`), Verilator, GTKWave, EDA Playground |
| **FPGA & Synthesis** | Xilinx Vivado, Intel Quartus, Yosys, OpenLane (Open-Source RTL-to-GDSII) |
| **Analog & Mixed-Signal** | LTspice, Cadence Virtuoso, Synopsys HSPICE, Ngspice, Xschem, Magic VLSI |
| **PCB Design** | KiCad (Open-Source), Altium Designer, Autodesk Eagle, EasyEDA |
| **Scripting & Automation** | Python, Tcl, Bash, Makefile |

---

## Hands-On Projects

### Digital VLSI
- [ ] 4-bit / 8-bit ALU & Simple RISC-V Single-Cycle Processor in Verilog
- [ ] Parameterized Synchronous & Asynchronous FIFO
- [ ] UART / SPI / I2C Controller with SystemVerilog Testbench
- [ ] Traffic Light / Vending Machine FSM with SVA Assertions

### Analog & Mixed-Signal
- [ ] Two-Stage CMOS Op-Amp Design & Stability Simulation in LTspice / Ngspice
- [ ] Current Mirror & Bandgap Voltage Reference Circuit
- [ ] 4-bit R-2R DAC or SAR ADC Simulation

### PCB Design
- [ ] Custom STM32 / ESP32 Minimal Development Board (4-Layer PCB in KiCad)
- [ ] USB-to-UART Converter or Regulated Power Supply Board with Gerber Export

---

## Recommended Learning Resources

- **Digital & Analog Electronics:** [Digital and Analog Playlist (ALL ABOUT ELECTRONICS)](https://www.youtube.com/watch?v=qhjj6WG7Rgc&list=PLwjK_iyK4LLArUHRm3SvPLT0XWlVhpl4h)
- **Core Electronics & Microelectronics:**
  - [Introduction to Electronics](https://youtube.com/playlist?list=PLTFMW-rP7fuqMiK174et4SKbbMKd4VjdU)
  - [MicroElectronics Course (NPTEL)](https://www.youtube.com/watch?v=366BVdmcUxk&list=PLLy_2iUCG87C-GS7B4vJ37Iz3fevmYU1h)
  - [Network Analysis Playlist](https://www.youtube.com/watch?v=FF-rLTSynBQ&list=PL4zFSWGjyVv5uxvzbVLkn40vV42IQYB3y)
- **HDL Practice:** [HDLBits (Verilog Practice)](https://hdlbits.01xz.net/)
- **Online Simulators:** [EDA Playground](https://www.edaplayground.com/)
- **Open-Source Silicon & PCB:** [OpenLane](https://github.com/The-OpenROAD-Project/OpenLane) · [KiCad](https://www.kicad.org/)

---

## Daily Study Schedule

| Focus Area | Duration |
| :--- | :--- |
| Core Theory (Digital / Analog / STA) | 1 Hour |
| HDL Coding / Circuit Simulation (Verilog / SV / SPICE) | 1.5 Hours |
| EDA Tool Practice / PCB Layout | 1 Hour |
| Interview Questions & Revision | 30 Minutes |

---

*Happy Learning!*

