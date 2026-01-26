# KiCad AI Agent

Agente de IA especializado en KiCad para diseño de PCBs, esquemas y automatización.

## 🎯 ¿Qué es?

Un agente de AI (similar a Claude Code) especializado en KiCad que te ayuda con:

- **Diseño de PCBs**: Asistencia en layout, routing, stack-up de capas
- **Esquemáticos**: Creación y validación de esquemas
- **Reglas de Diseño**: Configuración de DRC para fabricantes (JLCPCB, PCBWay, etc.)
- **Librerías**: Creación de símbolos y footprints
- **Automatización**: Scripts Python para KiCad
- **Troubleshooting**: Diagnóstico de problemas en diseños

## 🚀 Uso

```bash
# Instalar el agente globalmente
npx @kicad@latest

# Usar el agente en tu proyecto KiCad
kicad analyze pcb://project.kicad_pcb
kicad optimize-routing --min-track-width 0.15mm
kicad check-drc --manufacturer jlcpcb
kicad generate-bom
kicad help "¿Cómo creo un footprint para un QFN-32?"
```

## 🧠 Base de Conocimiento

El agente está entrenado con:

- **Documentación oficial de KiCad 7/8/9**
- **Datasheets de componentes comunes**
- **Design rules de fabricantes** (JLCPCB, PCBWay, OSHPark)
- **Best practices de diseño de PCBs**
- **Ejemplos de automatización con Python**
- **Librerías de componentes comunes**

## 📚 Estructura del Agente

```
kicad-ai-agent/
├── agent/                    # Definición del agente
│   ├── system-prompt.md     # Prompt principal del sistema
│   ├── capabilities.md      # Capacidades del agente
│   └── knowledge-base/      # Base de conocimiento
│       ├── kicad-docs/      # Documentación de KiCad
│       ├── design-rules/    # Reglas de diseño
│       ├── tutorials/       # Tutoriales y guías
│       └── examples/        # Ejemplos de código
├── cli/                     # CLI tool
│   ├── src/
│   │   ├── commands/       # Comandos del agente
│   │   └── tools/          # Herramientas de análisis
│   └── package.json
└── knowledge/              # Datos de entrenamiento
    ├── pdfs/               # PDFs descargados
    ├── docs/               # Documentación extraída
    └── embeddings/         # Embeddings vectoriales (opcional)
```

## 🔧 Instalación

### Desde npm

```bash
npm install -g @kicad

# Inicializar en tu proyecto
cd mi-proyecto-kicad
kicad init
```

### Desde source

```bash
git clone https://github.com/Maykhol10/AGENTES-IA.git
cd AGENTES-IA
npm install
npm link
```

## 💡 Ejemplos de Uso

### Análisis de PCB

```bash
kicad analyze board.kicad_pcb
```

**Salida del agente:**
```
Analizando tu PCB...

📊 Resumen:
- Dimensiones: 100mm x 80mm
- Capas: 4 (Top, Bottom, GND, PWR)
- Componentes: 47
- Vias: 23

⚠️ Advertencias:
1. Track width de 0.1mm en net "3V3" está por debajo del mínimo para la corriente esperada
2. Via spacing en áreas de alta densidad puede causar problemas de fabricación

✅ Recomendaciones:
1. Aumentar track width de alimentación a mínimo 0.3mm
2. Usar vias tenting para mejorar manufacturabilidad
3. Considerar agregar pour polygons para GND

¿Necesitas ayuda implementando alguna corrección?
```

### Optimización para Fabricante

```bash
kicad optimize --for jlcpcb
```

### Generación de Script

```bash
kicad generate-script "Exportar gerbers con capas personalizadas"
```

**Genera:**
```python
# export_gerbers.py
import pcbnew
import os

board = pcbnew.GetBoard()

# Configuración de capas para JLCPCB
plot_controller = pcbnew.PLOT_CONTROLLER(board)
plot_options = plot_controller.GetPlotOptions()

# Configurar opciones...
```

## 🧩 Capacidades del Agente

### 1. Análisis de Diseño
- Verificar reglas de diseño
- Detectar problemas comunes
- Sugerir optimizaciones
- Calcular impedancias

### 2. Generación de Código
- Scripts de automatización Python
- Plugins de KiCad
- Archivos de configuración
- Generadores de BOM

### 3. Asistencia Técnica
- Responder preguntas sobre KiCad
- Explicar conceptos de diseño
- Proporcionar mejores prácticas
- Troubleshooting de problemas

### 4. Integración con Fabricantes
- Design rules para JLCPCB, PCBWay, etc.
- Exportación en formatos específicos
- Validación de manufacturabilidad (DFM)

## 🎓 Entrenamiento del Agente

El agente usa un sistema de prompts con RAG (Retrieval-Augmented Generation):

1. **System Prompt**: Define la personalidad y capacidades del agente
2. **Knowledge Base**: Documentación y ejemplos indexados
3. **Context Injection**: Información relevante del proyecto actual
4. **Tool Use**: Herramientas para leer archivos .kicad_pcb, .kicad_sch, etc.

### Agregar Conocimiento

```bash
# Agregar un PDF a la base de conocimiento
kicad knowledge add path/to/datasheet.pdf

# Indexar documentación
kicad knowledge index

# Buscar en la base de conocimiento
kicad knowledge search "QFN footprint guidelines"
```

## 🔜 Próximos Pasos

- [ ] Integración con Claude Code (como skill/extension)
- [ ] Soporte para KiCad 10
- [ ] Base de conocimientos expandida
- [ ] Modo interactivo (chat)
- [ ] Integración con herramientas CI/CD
- [ ] Plugins para editores populares

## 📖 Documentación

Ver [docs/](docs/) para:
- Guías detalladas de uso
- API reference
- Contributing
- Arquitectura del agente

## 🤝 Contribuciones

¡Contribuciones bienvenidas! Especialmente:
- Nuevas capacidades del agente
- Mejoras en la base de conocimiento
- Corrección de bugs
- Documentación

## 📄 Licencia

MIT

## 🙏 Agradecimientos

- KiCad EDA Suite
- Claude Code (Anthropic)
- Comunidad de KiCad

---

**¿Listo para diseñar mejores PCBs con IA?**

```bash
npx @kicad@latest help
```
