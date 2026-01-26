# @kicad-configs/shared

Shared utilities and types for KiCad Configs monorepo.

## Installation

```bash
npm install @kicad-configs/shared
```

## Usage

```typescript
import { Config, ConfigCategory, CATEGORIES } from '@kicad-configs/shared'

const category: ConfigCategory = 'design-rules'
const config: Config = {
  id: 'example',
  name: 'Example Config',
  category: 'design-rules',
  // ...
}
```

## Contents

- **types.ts**: TypeScript interfaces and types
- **constants.ts**: Constants for categories, platforms, versions
