# KiCad Quick Reference Guide

## Keyboard Shortcuts

### Common Shortcuts (Windows/Linux)

| Action | Shortcut |
|--------|----------|
| Undo | Ctrl+Z |
| Redo | Ctrl+Y |
| Delete | Delete |
| Duplicate | Ctrl+D |
| Drag | Ctrl+Drag |
| Pan View | Mouse Wheel / Ctrl+Drag |
| Zoom In | Ctrl++ |
| Zoom Out | Ctrl+- |
| Zoom Fit | Ctrl+F |
| Find | Ctrl+F |
| Refresh | F5 |

### Schematic Editor

| Action | Shortcut |
|--------|----------|
| Place Component | A |
| Place Power Port | A (select power flag) |
| Place Wire | W |
| Place Bus | B |
| Place Junction | J |
| Place Label | L |
| Place Global Label | Ctrl+L |
| Place No Connect Flag | K |
| Edit Component | E |
| Edit Value | V |
| Edit Reference | U |
| Annotate | Ctrl+A |

### PCB Editor

| Action | Shortcut |
|--------|----------|
| Place Track | X |
| Place Via | V |
| Draw Zone | Ctrl+B |
| Draw Line | Ctrl+Shift+L |
| Draw Circle | Ctrl+Shift+C |
| Draw Arc | Ctrl+Shift+A |
| Draw Polygon | Ctrl+Shift+P |
| Edit Track | E |
| Drag Track | G |
| Delete Track | Delete |
| Highlight Net | `/` |
| Display Options | Ctrl+D |
| Route Track | Ctrl+X |

## File Formats

### Project Files
- `.kicad_pro` - Project file (KiCad 7+)
- `.pro` - Legacy project file (KiCad 6 and earlier)
- `.kicad_sch` - Schematic file
- `.kicad_pcb` - PCB layout file
- `.kicad_wks` - Worksheet (title block) template

### Library Files
- `.kicad_sym` - Symbol library (KiCad 6+)
- `.lib` - Legacy symbol library (KiCad 5 and earlier)
- `.kicad_mod` - Footprint file
- `.pretty` - Footprint library folder
- `.kicad_dru` - Design rules
- `.sym-lib-table` - Symbol library table
- `fp-lib-table` - Footprint library table

### Output Files
- `.gbr` / `.gtl` / `.gbl` - Gerber files
- `.drl` - Drill file
- `.pos` - Pick and place file
- `.csv` - BOM file
- `.pdf` - Plot file
- `.svg` - SVG export
- `.dsn` - Specctra PCB file
- `.ses` - Session file (Specctra)

## Default Layers

### Front/Back
- **F.Cu** (Front Copper) - Top layer (1)
- **B.Cu** (Back Copper) - Bottom layer (31)

### Inner Layers (for 4+ layer boards)
- **In1.Cu** (Inner Copper 1) - Layer 2
- **In2.Cu** (Inner Copper 2) - Layer 3

### Solder Mask
- **F.Mask** (Front Solder Mask) - Top solder mask (30)
- **B.Mask** (Back Solder Mask) - Bottom solder mask (31)

### Silkscreen
- **F.SilkS** (Front Silkscreen) - Top silkscreen (32)
- **B.SilkS** (Back Silkscreen) - Bottom silkscreen (33)

### Paste Mask
- **F.Paste** (Front Paste) - Top paste (34)
- **B.Paste** (Back Paste) - Bottom paste (35)

### Adhesive
- **F.Adhes** (Front Adhesive) - Top adhesive (36)
- **B.Adhes** (Back Adhesive) - Bottom adhesive (37)

### Courtyard
- **F.Courtyard** (Front Courtyard) - Top courtyard (38)
- **B.Courtyard** (Back Courtyard) - Bottom courtyard (39)

### Fabrication
- **Edge.Cuts** - Board outline (44)
- **Margin** - Margin (45)
- **Dwgs.User** - User drawings (51)
- **Cmts.User** - User comments (52)
- **Eco1.User** - User drawings 1 (49)
- **Eco2.User** - User drawings 2 (50)

## Common Design Rules

### Minimum Dimensions (Typical)

| Parameter | Value | Notes |
|-----------|-------|-------|
| Track Width (signal) | 0.15mm | For standard PCBs |
| Track Width (power) | 0.3mm+ | Based on current |
| Clearance | 0.15mm | Standard |
| Via Drill | 0.3mm | Minimum |
| Via Diameter | 0.6mm | Minimum |
| Annular Ring | 0.15mm | Beyond drill |
| Solder Mask Expansion | 0.05mm | Default |
| Silkscreen Line Width | 0.15mm | Minimum |
| Silkscreen Text Height | 1.0mm | Minimum readable |

### Track Width vs Current (IPC-2221)

| Current | External 1oz | Internal 1oz | External 2oz | Internal 2oz |
|---------|--------------|--------------|--------------|--------------|
| 0.5A | 0.15mm | 0.3mm | 0.1mm | 0.2mm |
| 1A | 0.3mm | 0.6mm | 0.2mm | 0.4mm |
| 2A | 0.6mm | 1.2mm | 0.4mm | 0.8mm |
| 3A | 0.9mm | 1.8mm | 0.6mm | 1.2mm |
| 5A | 1.5mm | 3.0mm | 1.0mm | 2.0mm |

## Net Classes

### Typical Net Classes

**Power Net Class**
- Clearance: 0.3mm
- Track width: 0.6mm
- Via drill: 0.6mm
- Via diameter: 1.2mm

**Signal Net Class**
- Clearance: 0.15mm
- Track width: 0.25mm
- Via drill: 0.3mm
- Via diameter: 0.6mm

**High Speed Net Class**
- Clearance: 0.15mm
- Track width: 0.15mm (impedance controlled)
- Via drill: 0.3mm
- Via diameter: 0.6mm

**Differential Pair Net Class**
- Clearance: 0.15mm
- Track width: 0.15mm
- Via drill: 0.3mm
- Via diameter: 0.6mm
- Track gap: 0.15mm
- Track coupling: 0.15mm

## Grid Settings

### Common Grids

| Application | Grid |
|-------------|------|
| General routing | 0.25mm / 10mil |
| Fine pitch components | 0.05mm / 2mil |
| BGA routing | 0.025mm / 1mil |
| Vias | 0.1mm / 5mil |
| Silkscreen | 0.5mm / 20mil |
| Courtyard | 0.05mm / 2mil |

## Component Designators

### Standard Prefixes

| Type | Prefix | Examples |
|------|--------|----------|
| Resistors | R | R1, R2, R3 |
| Capacitors | C | C1, C2, C3 |
| Inductors | L | L1, L2, L3 |
| Diodes | D | D1, D2, D3 |
| LEDs | LED | LED1, LED2 |
| Transistors | Q | Q1, Q2, Q3 |
| ICs | U | U1, U2, U3 |
| Connectors | J | J1, J2, J3 |
| Headers | JP | JP1, JP2 |
| Test points | TP | TP1, TP2 |
| Mounting holes | H | H1, H2 |
| Fuses | F | F1, F2 |
| Jumpers | JP | JP1, JP2 |
| Crystals | Y | Y1, Y2 |
| Oscillators | X | X1, X2 |
| Relays | K | K1, K2 |
| Switches | SW | SW1, SW2 |
| Transformers | T | T1, T2 |

## Common Text Variables

### Project Text Variables

```
${PROJECT}        - Project name
${REVISION}       - Revision number
${DATE}           - Date
${TIME}           - Time
${COMPANY}        - Company name
${ISSUE}          - Issue number
${FILENAME}       - File name
${FILEPATH}       - File path
```

### Sheet Text Variables

```
${SHEETNAME}      - Sheet name
${SHEETPATH}      - Sheet path
${SHEET}          - Sheet number
${SHEETCOUNT}     - Total sheets
```

## Python Scripting (pcbnew)

### Common Imports

```python
import pcbnew
import wx
from pcbnew import *
```

### Get Board

```python
board = pcbnew.GetBoard()
```

### Get All Modules

```python
for module in board.GetModules():
    reference = module.GetReference()
    value = module.GetValue()
    position = module.GetPosition()
    print(f"{reference}: {value} at {position}")
```

### Get All Tracks

```python
for track in board.GetTracks():
    start = track.GetStart()
    end = track.GetEnd()
    width = track.GetWidth()
    net = track.GetNet()
    print(f"Track from {start} to {end}, width: {width}")
```

### Load Board

```python
board = pcbnew.LoadBoard("path/to/file.kicad_pcb")
```

### Save Board

```python
pcbnew.SaveBoard("path/to/file.kicad_pcb", board)
```

### Create New Track

```python
track = pcbnew.PCB_TRACK(board)
track.SetStart(pcbnew.VECTOR2I(10000000, 10000000))
track.SetEnd(pcbnew.VECTOR2I(20000000, 10000000))
track.SetWidth(pcbnew.FromMM(0.25))
track.SetNetCode(net_code)
board.Add(track)
```

## Gerber Export Settings

### Standard Layers for JLCPCB

**Gerber Layers to Export:**
- F.Cu (1)
- B.Cu (31)
- F.SilkS (32)
- B.SilkS (33)
- F.Mask (30)
- B.Mask (31)
- F.Paste (34)
- B.Paste (35)
- Edge.Cuts (44)

**Settings:**
- Units: Millimeters
- Protocol: Gerber RS-274X
- Coordinate format: 4.6
- Zero suppression: None
- Tent vias: Yes (optional)

## Drill File Settings

### Standard Drill File

**Settings:**
- Units: Millimeters
- Format: 2.5
- Zero suppression: None
- Minimal header: Yes
- Mirror y-axis: No (usually)

## Common Issues and Solutions

### Issue: DRC Errors

**Clearance Error:**
- Increase spacing between tracks/pads
- Check design rule settings

**Unconnected Net:**
- Add missing connections
- Verify net names match

**Invalid Footprint:**
- Check pad numbers match symbol pins
- Verify footprint is valid

### Issue: ERC Errors

**Power Input Not Driven:**
- Add power output flag
- Check power source connection

**Pin Not Connected:**
- Connect pin or add no-connect flag
- Verify net connections

**Duplicate Reference:**
- Re-annotate schematic
- Check for manual duplicates

## Tips and Tricks

### Design
1. Use grid snaps for alignment
2. Use 45-degree angles for tracks (not 90)
3. Keep power traces short and wide
4. Use ground planes where possible
5. Place decoupling capacitors close to IC pins
6. Use thermal reliefs for ground connections
7. Keep high-speed traces short and direct
8. Match trace lengths for differential pairs
9. Use test points for critical nets
10. Add fiducials for fine-pitch components

### Schematic
1. Use hierarchical sheets for complex designs
2. Label all power nets
3. Use net classes for organization
4. Add test points to important nets
5. Document design notes
6. Use off-sheet connectors for inter-sheet connections
7. Keep schematic organized and readable
8. Use standard symbols when possible

### PCB Layout
1. Place components logically (group related parts)
2. Consider manufacturing constraints
3. Keep high-frequency components close together
4. Use vias sparingly
5. Avoid acute angles (< 45°)
6. Use proper stack-up for impedance control
7. Consider thermal management
8. Add mounting holes early
9. Label silkscreen clearly
10. Verify courtyard overlap
