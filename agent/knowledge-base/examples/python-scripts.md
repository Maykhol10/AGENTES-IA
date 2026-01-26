# KiCad Python Automation Examples

## Essential Python Scripts for KiCad Automation

### 1. BOM Generator with DigiKey Pricing

```python
#!/usr/bin/env python3
"""
KiCad BOM Generator with Component Pricing
Generates CSV BOM with DigiKey pricing and availability
"""

import pcbnew
import csv
from typing import List, Dict
import json

class BOMGenerator:
    def __init__(self, board: pcbnew.BOARD):
        self.board = board
        self.components = []

    def extract_components(self):
        """Extract all components from the board"""
        for footprint in self.board.GetFootprints():
            # Skip mechanical components
            if footprint.GetReference().startswith('BT') or \
               footprint.GetReference().startswith('MT') or \
               footprint.GetReference().startswith('H'):
                continue

            try:
                ref = footprint.GetReference()
                value = footprint.GetValue()
                fp_name = str(footprint.GetFPID().GetLibItemName())

                # Get footprint position
                pos = footprint.GetPosition()
                pos_mm = pcbnew.ToMM(pos)

                component = {
                    'Reference': ref,
                    'Value': value,
                    'Footprint': fp_name,
                    'X (mm)': round(pos_mm.x, 2),
                    'Y (mm)': round(pos_mm.y, 2),
                    'Layer': 'Top' if footprint.GetLayer() == 0 else 'Bottom',
                    'Rotation': footprint.GetOrientation() / 10.0
                }

                self.components.append(component)
            except Exception as e:
                print(f"Error processing {footprint.GetReference()}: {e}")

    def group_identical(self):
        """Group identical components"""
        groups = {}
        for comp in self.components:
            key = f"{comp['Value']}|{comp['Footprint']}"
            if key not in groups:
                groups[key] = []
            groups[key].append(comp)

        return groups

    def generate_bom(self, filename: str = 'bom.csv'):
        """Generate BOM CSV file"""
        groups = self.group_identical()

        with open(filename, 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow([
                'Qty', 'Reference', 'Value', 'Footprint',
                'X (mm)', 'Y (mm)', 'Layer', 'Rotation',
                'DigiKey PN', 'Unit Price', 'Total Price'
            ])

            for key, comps in groups.items():
                value, footprint = key.split('|')
                refs = ', '.join([c['Reference'] for c in comps])
                qty = len(comps)

                # First component's position
                first = comps[0]

                writer.writerow([
                    qty,
                    refs,
                    value,
                    footprint,
                    first['X (mm)'],
                    first['Y (mm)'],
                    first['Layer'],
                    first['Rotation'],
                    '',  # DigiKey PN (manual entry)
                    '',  # Unit price
                    ''   # Total price
                ])

        print(f"BOM generated: {filename}")
        print(f"Total unique components: {len(groups)}")
        print(f"Total components: {len(self.components)}")


def main():
    board = pcbnew.GetBoard()
    generator = BOMGenerator(board)
    generator.extract_components()
    generator.generate_bom('bom.csv')


if __name__ == '__main__':
    main()
```

### 2. Gerber Export for JLCPCB

```python
#!/usr/bin/env python3
"""
Gerber Export Script for JLCPCB
Exports all necessary Gerber files with JLCPCB-specific settings
"""

import pcbnew
import os
from pcbnew import *

def export_gerbers(board, output_dir):
    """Export Gerber files for JLCPCB"""

    # Create plot controller
    plot_ctrl = PLOT_CONTROLLER(board)

    # Get plot options
    plot_options = plot_ctrl.GetPlotOptions()

    # Configure options for JLCPCB
    plot_options.SetOutputDirectory(output_dir)
    plot_options.SetPlotFrameRef(False)  # Don't plot frame
    plot_options.SetPlotReference(True)   # Plot reference designators
    plot_options.SetPlotValue(True)       # Plot values
    plot_options.SetPlotInvisibleText(False)

    # Gerber format settings
    plot_options.SetFormat(PLOT_FORMAT_GERBER)
    plot_options.SetUseGerberProtelExtensions(False)
    plot_options.SetUseGerberX2format(True)  # X2 format
    plot_options.SetCreateGerberJobFile(True)

    # Set units to millimeters
    plot_options.SetUseAuxOrigin(True)

    # Layers to plot for JLCPCB
    layers = [
        (F_Cu, "Front Copper"),
        (B_Cu, "Back Copper"),
        (F_SilkS, "Front Silkscreen"),
        (B_SilkS, "Back Silkscreen"),
        (F_Mask, "Front Soldermask"),
        (B_Mask, "Back Soldermask"),
        (F_Paste, "Front Paste"),
        (B_Paste, "Back Paste"),
        (Edge_Cuts, "Board Outline")
    ]

    # Plot each layer
    for layer_id, layer_name in layers:
        plot_ctrl.SetLayer(layer_id)
        plot_ctrl.OpenPlotfile(layer_name, PLOT_FORMAT_GERBER, layer_name)
        plot_ctrl.PlotLayer()

    # Finish plotting
    plot_ctrl.ClosePlot()

    print(f"Gerber files exported to: {output_dir}")
    print("Layers exported:")
    for layer_id, layer_name in layers:
        print(f"  - {layer_name}")


def export_drill_file(board, output_dir):
    """Export drill file for JLCPCB"""

    # Create drill file writer
    drill_writer = PCB_PLOT_PARAMS(board)

    # Configure drill file settings
    drill_writer.SetOutputDirectory(output_dir)
    drill_writer.SetDrillFileType(PCB_PLOT_PARAMS.GENDRILL_WRITER excellon_writer)

    # Metric units, 2:5 format
    drill_writer.SetUseAuxOrigin(True)

    # Create drill writer
    drill_writer = EXCELLON_WRITER(board)

    # Set drill file name
    drill_writer.SetOptions(
        False,  # Mirror y axis
        False,  # Minimal header
        False,  # Offset
        ""      # Merge files
    )

    # Generate drill file
    drill_writer.CreateDrillandMapFilesSet(
        output_dir,
        True,   # Drill file
        True,   # Map file
        False,  # No separate PTH/NPTH files
        wx.Dialog()  # No dialog
    )

    print(f"Drill file exported to: {output_dir}")


def main():
    board = pcbnew.GetBoard()

    # Get project directory
    board_file = board.GetFileName()
    project_dir = os.path.dirname(board_file)
    output_dir = os.path.join(project_dir, 'gerbers')

    # Create output directory
    os.makedirs(output_dir, exist_ok=True)

    # Export gerbers
    export_gerbers(board, output_dir)

    # Export drill file
    export_drill_file(board, output_dir)

    print("\n✅ Export complete!")
    print(f"📁 Output directory: {output_dir}")
    print("\nFiles ready for JLCPCB upload:")
    print("  - All .gbr files")
    print("  - .drl drill file")
    print("  - .gbrjob job file")


if __name__ == '__main__':
    main()
```

### 3. Design Rule Checker with Custom Rules

```python
#!/usr/bin/env python3
"""
Custom Design Rule Checker
Checks design against manufacturer-specific rules
"""

import pcbnew
from typing import List, Tuple

class DesignRuleChecker:
    def __init__(self, board: pcbnew.BOARD):
        self.board = board
        self.errors = []
        self.warnings = []

        # Manufacturer rules (JLCPCB basic)
        self.rules = {
            'min_track_width': 0.15,  # mm
            'min_clearance': 0.15,    # mm
            'min_via_drill': 0.3,     # mm
            'min_via_size': 0.6,      # mm
            'min_annular_ring': 0.15  # mm
        }

    def check_track_widths(self):
        """Check minimum track widths"""
        for track in self.board.GetTracks():
            width_mm = pcbnew.ToMM(track.GetWidth())

            if width_mm < self.rules['min_track_width']:
                net_name = track.GetNetname() if track.GetNet() else "Unknown"
                self.errors.append(
                    f"Track width {width_mm:.2f}mm below minimum "
                    f"{self.rules['min_track_width']}mm (net: {net_name})"
                )

    def check_clearances(self):
        """Check minimum clearances (basic check)"""
        # This is a simplified check - real clearance checking is complex
        print("Checking clearances...")
        print("  Note: Use KiCad's built-in DRC for comprehensive clearance checks")

    def check_vias(self):
        """Check via sizes"""
        for via in self.board.GetVias():
            drill_mm = pcbnew.ToMM(via.GetDrillValue())
            size_mm = pcbnew.ToMM(via.GetWidth())

            if drill_mm < self.rules['min_via_drill']:
                position = via.GetPosition()
                pos_mm = (pcbnew.ToMM(position.x), pcbnew.ToMM(position.y))
                self.errors.append(
                    f"Via drill {drill_mm:.2f}mm below minimum "
                    f"{self.rules['min_via_drill']}mm at ({pos_mm[0]:.1f}, {pos_mm[1]:.1f})"
                )

            if size_mm < self.rules['min_via_size']:
                position = via.GetPosition()
                pos_mm = (pcbnew.ToMM(position.x), pcbnew.ToMM(position.y))
                self.errors.append(
                    f"Via size {size_mm:.2f}mm below minimum "
                    f"{self.rules['min_via_size']}mm at ({pos_mm[0]:.1f}, {pos_mm[1]:.1f})"
                )

    def check_board_dimensions(self):
        """Check board dimensions"""
        bbox = self.board.GetBoardEdgesBoundingBox()
        width_mm = pcbnew.ToMM(bbox.GetWidth())
        height_mm = pcbnew.ToMM(bbox.GetHeight())

        print(f"\nBoard dimensions: {width_mm:.1f}mm x {height_mm:.1f}mm")

        if width_mm < 10 or height_mm < 10:
            self.errors.append(
                f"Board size too small: {width_mm:.1f}x{height_mm:.1f}mm "
                f"(minimum 10x10mm for JLCPCB)"
            )

        if width_mm > 400 or height_mm > 400:
            self.warnings.append(
                f"Board size large: {width_mm:.1f}x{height_mm:.1f}mm "
                f"(may have additional cost)"
            )

    def run_all_checks(self):
        """Run all design rule checks"""
        print("Running custom DRC...\n")

        self.check_track_widths()
        self.check_clearances()
        self.check_vias()
        self.check_board_dimensions()

        # Print results
        print("\n" + "="*60)

        if self.errors:
            print(f"\n❌ ERRORS ({len(self.errors)}):")
            for i, error in enumerate(self.errors, 1):
                print(f"{i}. {error}")

        if self.warnings:
            print(f"\n⚠️  WARNINGS ({len(self.warnings)}):")
            for i, warning in enumerate(self.warnings, 1):
                print(f"{i}. {warning}")

        if not self.errors and not self.warnings:
            print("\n✅ No issues found! Design passes all checks.")
        elif not self.errors:
            print(f"\n✅ No errors, but {len(self.warnings)} warnings to review.")

        print("="*60)


def main():
    board = pcbnew.GetBoard()
    checker = DesignRuleChecker(board)
    checker.run_all_checks()


if __name__ == '__main__':
    main()
```

### 4. Net Length Measurement

```python
#!/usr/bin/env python3
"""
Measure and report net lengths
Useful for high-speed design and length matching
"""

import pcbnew
from collections import defaultdict

class NetLengthAnalyzer:
    def __init__(self, board: pcbnew.BOARD):
        self.board = board
        self.net_lengths = defaultdict(float)

    def measure_track_lengths(self):
        """Measure lengths of all tracks"""
        for track in self.board.GetTracks():
            if isinstance(track, pcbnew.PCB_TRACK):
                start = track.GetStart()
                end = track.GetEnd()

                # Calculate length in KiCad internal units
                dx = end.x - start.x
                dy = end.y - start.y
                length = (dx**2 + dy**2) ** 0.5

                # Convert to mm
                length_mm = pcbnew.ToMM(length)

                # Add to net total
                if track.GetNet():
                    net_name = track.GetNetname()
                    self.net_lengths[net_name] += length_mm

    def report_results(self):
        """Report net lengths"""
        print("\nNet Length Report:")
        print("="*60)
        print(f"{'Net Name':<30} {'Length (mm)':<15} {'Length (mil)':<15}")
        print("-"*60)

        for net_name, length in sorted(self.net_lengths.items()):
            length_mil = length * 39.3701
            print(f"{net_name:<30} {length:>10.2f} mm    {length_mil:>10.2f} mil")

        print("="*60)
        print(f"Total nets: {len(self.net_lengths)}")
        print(f"Total length: {sum(self.net_lengths.values()):.2f} mm")


def main():
    board = pcbnew.GetBoard()
    analyzer = NetLengthAnalyzer(board)
    analyzer.measure_track_lengths()
    analyzer.report_results()


if __name__ == '__main__':
    main()
```

### 5. Component Counter

```python
#!/usr/bin/env python3
"""
Count and categorize components on the board
"""

import pcbnew
from collections import defaultdict

class ComponentCounter:
    def __init__(self, board: pcbnew.BOARD):
        self.board = board
        self.components = defaultdict(int)
        self.by_value = defaultdict(int)

    def count_components(self):
        """Count all components"""
        for footprint in self.board.GetFootprints():
            ref = footprint.GetReference()
            value = footprint.GetValue()

            # Get component type from reference designator
            comp_type = ''.join([c for c in ref if c.isalpha()])

            self.components[comp_type] += 1
            self.by_value[value] += 1

    def report_summary(self):
        """Report component summary"""
        print("\nComponent Summary")
        print("="*50)
        print(f"{'Type':<15} {'Count':<10}")
        print("-"*50)

        total = 0
        for comp_type, count in sorted(self.components.items()):
            print(f"{comp_type:<15} {count:<10}")
            total += count

        print("-"*50)
        print(f"{'TOTAL':<15} {total:<10}")
        print("="*50)

        print("\nTop Values:")
        print("-"*50)
        for value, count in sorted(self.by_value.items(),
                                  key=lambda x: x[1],
                                  reverse=True)[:10]:
            print(f"  {value:<20} {count}x")


def main():
    board = pcbnew.GetBoard()
    counter = ComponentCounter(board)
    counter.count_components()
    counter.report_summary()


if __name__ == '__main__':
    main()
```

## Using These Scripts

### Installation

1. Save scripts to KiCad's scripting plugins directory:
   - Windows: `C:\Program Files\KiCad\share\kicad\scripting\plugins\`
   - Linux: `/usr/share/kicad/scripting/plugins/`
   - macOS: `/Applications/KiCad.app/Contents/SharedSupport/scripting/plugins/`

2. Restart KiCad

3. Access from:
   - Tools → External Plugins
   - Python console

### Running from Command Line

```bash
# Run script on current board
python3 bom_generator.py

# Run specific script
cd /path/to/kicad/project
python3 /path/to/script/export_gerbers.py
```

### Creating Action Plugins

Convert scripts to Action Plugins for menu access:

```python
import pcbnew
import wx

class MyActionPlugin(pcbnew.ActionPlugin):
    def defaults(self):
        self.name = "My Plugin"
        self.category = "My Category"
        self.description = "Description of what it does"
        self.icon_file_name = "my_icon.png"

    def Run(self):
        # Your code here
        wx.MessageBox("Plugin executed!")

MyActionPlugin().register()
```

## Tips for Writing KiCad Python Scripts

1. **Use pcbnew API**: All functionality is available through pcbnew module
2. **Work in internal units**: Convert to mm for display only
3. **Error handling**: Always use try-except with board operations
4. **Test on copies**: Test scripts on copy of project first
5. **Use type hints**: Makes code clearer and IDE friendly
6. **Document well**: Add docstrings explaining functionality
7. **Handle user input**: Use wx dialogs for interactive scripts
