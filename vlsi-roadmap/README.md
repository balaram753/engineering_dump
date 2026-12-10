# VLSI & Hardware Design Roadmap

A structured, interactive roadmap covering the **3 core VLSI streams (Digital, Analog, Mixed-Signal)** plus **PCB Design** as a separate hardware stream.

## Digital Electronics

Core digital logic and CMOS gate-level foundations required before writing RTL or analyzing timing.

### Logic Gates & CMOS

Number systems, Boolean algebra, K-maps, and CMOS inverter characteristics (VTC, noise margins, dynamic and static power).

- 🎞️ [Digital and Analog Electronics Playlist](https://www.youtube.com/watch?v=qhjj6WG7Rgc&list=PLwjK_iyK4LLArUHRm3SvPLT0XWlVhpl4h) - Core digital logic and analog foundations

### Combinational & Sequential

Multiplexers, demultiplexers, encoders, decoders, adders, comparators, latches vs. flip-flops (SR, JK, D, T), setup/hold time, and metastability.

- 🔗 [HDLBits Digital Logic Practice](https://hdlbits.01xz.net/) - Interactive Verilog & digital logic exercises

### FSM Design

Mealy and Moore finite state machines, state encoding (binary, one-hot, Gray), and glitch-free state transitions.

- 🔗 [HDLBits FSM Problems](https://hdlbits.01xz.net/wiki/Problem_sets) - Hands-on FSM coding problems

### Memory Basics

On-chip memory architectures including 6T SRAM, DRAM, ROM, register files, and synchronous/asynchronous FIFOs.

## HDL & RTL Design

Hardware description languages used to model, simulate, and synthesize digital systems.

### Verilog HDL

Gate-level, dataflow, and behavioral modeling; `wire` vs. `reg`; blocking (`=`) vs. non-blocking (`<=`) assignments; parameterized modules and `generate` blocks.

- 🔗 [HDLBits Verilog Practice](https://hdlbits.01xz.net/) - Interactive browser-based Verilog problems
- 🔗 [EDA Playground](https://www.edaplayground.com/) - Free online Verilog & SystemVerilog simulator

### SystemVerilog

Modern design and verification extensions: `logic`, `enum`, `struct`, interfaces, modports, `always_comb`/`always_ff`, dynamic arrays, and OOP classes.

- 🔗 [EDA Playground](https://www.edaplayground.com/) - Run SystemVerilog simulations in the browser

### RTL Synthesis & Constraints

Writing synthesizable RTL, avoiding unintended latches, and authoring Synopsys Design Constraints (SDC) for clock definitions and I/O delays.

- 🔗 [Yosys Open Synthesis Suite](https://yosyshq.net/yosys/) - Open-source RTL synthesis framework

## Verification

Ensuring RTL designs match specifications across corner cases before tape-out.

### Testbenches & SVA

Self-checking testbenches, scoreboards, and SystemVerilog Assertions (SVA — immediate and concurrent properties).

### Constrained Random & Coverage

`rand` / `randc` stimulus generation, `constraint` blocks, and functional coverage (`covergroup`, `coverpoint`, cross coverage).

### UVM Methodology

Universal Verification Methodology architecture: tests, environments, agents, sequencers, drivers, monitors, and TLM ports.

## Timing & DFT

Signoff timing verification and testability insertion for manufactured silicon.

### Static Timing Analysis (STA)

Timing paths (Reg-to-Reg, In-to-Reg, Reg-to-Out), setup and hold slack equations, clock skew, jitter, multi-cycle/false paths, and PVT corners.

### Clock Domain Crossing (CDC)

Metastability across asynchronous clock domains, 2-FF synchronizers, handshake protocols, and asynchronous Gray-code FIFOs.

### DFT & Scan Chains

Design for Testability: scan cell replacement, ATPG (Automatic Test Pattern Generation), fault models, and Memory BIST.

## RTL-to-GDSII

Physical implementation turning synthesized netlists into manufacturable GDSII masks.

### Floorplanning & Power

Macro placement, aspect ratio, pin assignment, power rings/stripes, IR drop, and electromigration checks.

### Placement & CTS

Standard cell placement, congestion minimization, and Clock Tree Synthesis (CTS) for balanced clock skew and latency.

### Routing & DRC / LVS

Global and detailed routing, antenna effect fixing, Design Rule Check (DRC), and Layout Versus Schematic (LVS) verification.

- 🔗 [OpenLane (Open-Source RTL-to-GDSII)](https://github.com/The-OpenROAD-Project/OpenLane) - Automated open-source RTL-to-GDSII flow

## Data Converters

Mixed-signal circuits bridging continuous-time analog signals and discrete-time digital logic.

### ADC Architectures

Sampling theorem, quantization noise, and Analog-to-Digital Converters: Flash, SAR (Successive Approximation), Pipeline, and Sigma-Delta.

### DAC Architectures

Digital-to-Analog Converters: R-2R ladder, binary-weighted, current-steering, and charge-redistribution architectures.

### Sample & Hold Circuits

Track-and-hold switches, charge injection, clock feedthrough, and aperture jitter.

## Clocking & References

Precision mixed-signal blocks for frequency synthesis, voltage stability, and signal comparison.

### Phase-Locked Loops (PLL)

Phase-Frequency Detector (PFD), charge pump, loop filter, Voltage-Controlled Oscillator (VCO), frequency dividers, and phase noise.

### Bandgap References

Temperature-independent voltage references combining PTAT and CTAT currents.

### Comparators

Static vs. dynamic latched comparators, kickback noise, hysteresis, and offset cancellation.

## Mixed-Signal Flow

Co-simulation and physical isolation techniques for mixed-signal SoCs.

### Verilog-AMS & Co-Sim

Mixed-signal behavioral modeling and SPICE + RTL co-simulation flows.

### Substrate Noise & Isolation

Separate analog/digital power domains, deep N-well isolation, and guard rings to block digital switching noise.

## Semiconductor & Transistors

Device physics and transistor models forming the foundation of analog IC design.

### PN Junctions & Diodes

Built-in potential, depletion region, forward/reverse bias, Zener/Schottky diodes, and junction capacitance.

- 🎞️ [Introduction to Electronics](https://youtube.com/playlist?list=PLTFMW-rP7fuqMiK174et4SKbbMKd4VjdU) - Diode and semiconductor basics

### BJT Fundamentals

NPN/PNP operation, active/saturation/cutoff regions, Early effect, and hybrid-pi model.

### MOSFET Physics

NMOS and PMOS operation, threshold voltage, cutoff/triode/saturation regions, channel-length modulation, and short-channel effects.

- 🎞️ [MicroElectronics Course (NPTEL)](https://www.youtube.com/watch?v=366BVdmcUxk&list=PLLy_2iUCG87C-GS7B4vJ37Iz3fevmYU1h) - Transistor physics and microelectronic circuits

### Small-Signal Models

Transconductance ($g_m$), output resistance ($r_o$), body effect, and parasitic capacitances ($C_{gs}$, $C_{gd}$).

## Analog Circuit Design

Transistor-level continuous-time circuit topologies and analysis.

### Single-Stage Amplifiers

Common-Source, Common-Gate, and Source-Follower (Common-Drain) stages with resistive and active loads.

### Current Mirrors & Biasing

Simple, cascode, and Wilson current mirrors; bias generation and compliance voltage.

### Differential & Cascode Amps

Differential pairs, Common-Mode Rejection Ratio (CMRR), telescopic and folded-cascode amplifiers.

### Op-Amps & Stability

Two-stage CMOS Op-Amp design, Miller compensation, gain margin, phase margin, and slew rate.

### Frequency Response

Poles, zeros, Miller theorem, Bode plots, and open-circuit time-constant bandwidth estimation.

### Noise Analysis

Thermal noise, flicker ($1/f$) noise, input-referred noise, and SNR optimization.

## Analog Layout

Physical mask design for precision analog circuits.

### Matching & Common-Centroid

Interdigitation, common-centroid placement, and dummy devices to minimize process gradients.

### Guard Rings & Latch-Up

Substrate/well contacts, guard rings, and latch-up prevention in CMOS processes.

### Parasitic Extraction (PEX)

Extracting layout RC parasitics and running post-layout SPICE simulations (Ngspice / Virtuoso).

## PCB Design (Separate Stream)

Board-level hardware engineering—distinct from on-chip IC design—taking circuits from schematic to fabricated PCBs.

### Schematic Capture

Component selection, datasheet reading, net naming conventions, hierarchical sheets, and BOM management.

### Symbols & Footprints

Creating custom schematic symbols and IPC-compliant SMD/through-hole PCB footprints.

### Layer Stackup & Routing

2-layer and 4-layer stackups, solid ground/power planes, trace width/current capacity, and via sizing.

### High-Speed & SI / PI

Controlled impedance, differential pair routing, length matching, and return path continuity.

### Decoupling & EMI / EMC

Decoupling capacitor placement, power integrity, loop-area minimization, and ESD/EMI protection.

### DRC & ERC Checks

Running Electrical Rule Checks (ERC) on schematics and Design Rule Checks (DRC) on PCB layouts.

### Gerber & Manufacturing

Exporting Gerber files, NC drill files, pick-and-place CPL, and Bill of Materials (BOM) for fab/assembly houses.

### KiCad & Altium Designer

Industry and open-source PCB EDA workflows for schematic capture, 3D board inspection, and layout.

- 🔗 [KiCad Official Website](https://www.kicad.org/) - Open-source cross-platform EDA suite for PCB design

