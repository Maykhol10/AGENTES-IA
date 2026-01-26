# KiCad AI Agent CLI

CLI tool for the KiCad AI Agent - Expert PCB design assistant.

## Installation

```bash
npm install -g @kicad
```

Or use with npx:

```bash
npx @kicad
```

## Usage

### Basic Commands

```bash
# Analyze a PCB file
kicad analyze board.kicad_pcb

# Ask a question
kicad ask "How do I create a footprint for a QFN-32?"

# Generate a Python script
kicad generate-script "Export BOM to CSV"

# Calculate trace width
kicad calc-trace --current 2A --length 50mm

# Interactive chat mode
kicad chat
```

### Examples

#### PCB Analysis

```bash
kicad analyze myproject.kicad_pcb
```

Output:
```
🔍 KiCad AI Agent - PCB Analysis

Analyzing: myproject.kicad_pcb

📊 Board Statistics:
--------------------------------------------------

Layers found: 4
  1. F.Cu
  2. In1.Cu
  3. In2.Cu
  4. B.Cu

Components: 47
Tracks: 234
Vias: 23

==================================================

💡 Agent Recommendations:
  - Run DRC to check for design rule violations
  - Verify track widths for power nets
  - Check clearance constraints
  - Review footprint orientations

✅ Analysis complete!
```

#### Ask Questions

```bash
kicad ask "What's the minimum via size for JLCPCB?"
```

#### Generate Scripts

```bash
kicad generate-script "Generate BOM with pricing" -o bom_generator.py
```

#### Calculate Trace Width

```bash
kicad calc-trace --current 2A --length 100mm --temp-rise 20 --weight 2
```

## Development

```bash
# Clone repository
git clone https://github.com/Maykhol10/AGENTES-IA.git
cd AGENTES-IA/apps/cli

# Install dependencies
npm install

# Run in development
npm run dev -- --help

# Build
npm run build

# Link globally
npm link
kicad --help
```

## Project Structure

```
apps/cli/
├── src/
│   ├── index.ts          # CLI entry point
│   ├── commands/         # Command implementations
│   ├── tools/            # Analysis tools
│   └── parsers/          # File parsers
├── package.json
└── tsconfig.json
```

## Commands

### analyze
Analyze KiCad PCB files and provide expert feedback.

**Usage:** `kicad analyze <file> [options]`

**Options:**
- `-v, --verbose` - Show detailed analysis

### ask
Ask the KiCad AI Agent questions about PCB design, KiCad, electronics.

**Usage:** `kicad ask <question>`

**Examples:**
- "How do I create differential pairs?"
- "What are JLCPCB's design rules?"
- "How to calculate impedance?"

### generate-script
Generate Python automation scripts for KiCad.

**Usage:** `kicad generate-script <task> [options]`

**Options:**
- `-o, --output <file>` - Output file name

**Examples:**
- "Export BOM to CSV"
- "Generate Gerber files"
- "Check design rules"

### calc-trace
Calculate minimum trace width based on current requirements.

**Usage:** `kicad calc-trace [options]`

**Options:**
- `-c, --current <amps>` - Current in Amperes (required)
- `-l, --length <mm>` - Trace length in mm (default: 50)
- `-t, --temp-rise <C>` - Temperature rise in °C (default: 10)
- `-w, --weight <oz>` - Copper weight in oz (default: 1)

### chat
Interactive chat mode for complex workflows.

**Usage:** `kicad chat`

## Knowledge Base

The agent uses a comprehensive knowledge base including:

- KiCad documentation (versions 7, 8, 9)
- PCB design best practices (IPC standards)
- Manufacturer specifications (JLCPCB, PCBWay, OSHPark)
- Python scripting examples
- Component datasheets

## Integration with Claude Code

To use this agent within Claude Code, add it as a skill:

1. Install the agent globally
2. Add to Claude Code settings
3. Use `@kicad` in your prompts

Example:
```
@kicad Analyze this PCB and suggest improvements
```

## Contributing

Contributions welcome! Please see:
- [Contributing Guide](../../../docs/CONTRIBUTING.md)
- [Architecture](../../../docs/ARCHITECTURE.md)

## License

MIT
