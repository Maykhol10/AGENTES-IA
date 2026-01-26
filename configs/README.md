# KiCad Configurations Repository

This directory contains KiCad configurations that can be installed via the CLI tool or web interface.

## Structure

```
configs/
├── design-rules/      # PCB design rules (.kicad_dru)
├── templates/         # Project templates
├── libraries/         # Symbols and footprints
├── settings/          # Global KiCad settings
├── scripts/           # Python automation scripts
└── metadata/          # Metadata and manifests
    ├── manifest.json  # Central catalog
    └── categories.json # Category definitions
```

## Adding a New Configuration

1. Create a directory in the appropriate category folder
2. Add a `.manifest.yml` file with configuration metadata
3. Add the configuration files
4. Update `metadata/manifest.json`

## Manifest Format

Each configuration should have a `.manifest.yml` file:

```yaml
id: unique-config-id
name: Human Readable Name
category: design-rules
version: 1.0.0
kicad_version: "8.0"
description: Configuration description
author: Author Name
license: MIT
tags:
  - tag1
  - tag2
files:
  - path: file.ext
    destination: destination/path/
    description: File description
install_steps:
  - Step 1
  - Step 2
```

## Categories

- **design-rules**: PCB design rules for manufacturers (JLCPCB, PCBWay, etc.)
- **templates**: Complete project templates
- **libraries**: Symbols, footprints, and component libraries
- **settings**: Global KiCad settings and preferences
- **scripts**: Python automation scripts
