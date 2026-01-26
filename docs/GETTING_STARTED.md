# KiCad AI Agent - Guía de Inicio Rápido

## 🚀 Instalación Rápida

### Opción 1: Instalación Global (Recomendado)

```bash
npm install -g @kicad
```

### Opción 2: Usar con npx (Sin instalar)

```bash
npx @kicad
```

### Opción 3: Desde el código fuente

```bash
git clone https://github.com/Maykhol10/AGENTES-IA.git
cd AGENTES-IA/apps/cli
npm install
npm link
```

## 📖 Comandos Básicos

### 1. Analizar un PCB

```bash
kicad analyze mi-proyecto.kicad_pcb
```

El agente analizará tu archivo PCB y te dará:
- Estadísticas del board (capas, componentes, tracks, vias)
- Recomendaciones de optimización
- Advertencias de diseño
- Sugerencias de mejoras

### 2. Hacer Preguntas

```bash
kicad ask "¿Cómo creo un footprint para un QFN-32?"
kicad ask "¿Cuáles son las reglas de diseño de JLCPCB?"
kicad ask "¿Cómo calculo impedancia característica?"
```

### 3. Generar Scripts de Automatización

```bash
kicad generate-script "Exportar BOM a CSV"
kicad generate-script "Generar archivos Gerber" -o export_gerbers.py
```

### 4. Calcular Ancho de Pista

```bash
kicad calc-trace --current 2A --length 50mm
```

Basado en estándares IPC-2221, calcula el ancho mínimo de pista necesario.

### 5. Modo Chat Interactivo

```bash
kicad chat
```

Para conversaciones complejas o flujos de trabajo extendidos.

## 💡 Casos de Uso Comunes

### Diseñar un PCB para JLCPCB

```bash
# 1. Analizar tu diseño actual
kicad analyze board.kicad_pcb

# 2. Preguntar sobre reglas de diseño
kicad ask "¿Cuáles son las reglas mínimas de JLCPCB?"

# 3. Calcular anchos de pista para alimentación
kicad calc-trace --current 3A --length 20mm

# 4. Generar script de exportación
kicad generate-script "Exportar Gerbers para JLCPCB" -o export_jlcpcb.py
```

### Crear un Footprint Personalizado

```bash
kicad ask "¿Cómo creo un footprint para un ESP32-WROOM?"
```

El agente te guiará paso a paso con:
- Dimensiones del componente
- Número de pines
- Pad sizes recomendados
- Courtyard requirements
- Silkscreen labels

### Resolver Problemas de DRC

```bash
# Analizar el board
kicad analyze board.kicad_pcb -v

# Pedir ayuda específica
kicad ask "¿Cómo soluciono errores de clearance en áreas densas?"
```

### Generar Documentación

```bash
kicad generate-script "Generar reporte de componentes con fotos"
```

## 🎓 Flujo de Trabajo Recomendado

### Para un Nuevo Proyecto

1. **Configuración Inicial**
   ```bash
   kicad ask "¿Cómo configuro un proyecto de 4 capas?"
   ```

2. **Definir Reglas de Diseño**
   ```bash
   kicad ask "¿Qué reglas de diseño necesito para mi fabricante?"
   ```

3. **Diseñar Esquemático**
   ```bash
   kicad ask "¿Cómo organizo mi esquemático jerárquicamente?"
   ```

4. **Layout del PCB**
   ```bash
   kicad analyze board.kicad_pcb
   kicad ask "¿Cómo optimizo el routing?"
   ```

5. **Verificación**
   ```bash
   kicad ask "¿Qué debo verificar antes de enviar a fabricación?"
   ```

6. **Exportación**
   ```bash
   kicad generate-script "Exportar todo para fabricación"
   ```

### Para Proyectos Existentes

```bash
# 1. Analizar el diseño actual
kicad analyze proyecto.kicad_pcb

# 2. Identificar problemas
kicad ask "Revisa este diseño y sugiere mejoras"

# 3. Optimizar
kicad ask "¿Cómo reduzco EMI en este diseño?"

# 4. Preparar para producción
kicad generate-script "Generar archivos de producción completos"
```

## 🛠️ Integración con Claude Code

El KiCad AI Agent puede integrarse como un skill de Claude Code:

### Configuración

1. Asegúrate de tener el agente instalado:
   ```bash
   npm install -g @kicad
   ```

2. En Claude Code, usa el agente directamente:
   ```
   @kicad Analiza este PCB y sugiere optimizaciones
   ```

### Ejemplos de Uso en Claude Code

```
@kicad Ayúdame a diseñar una fuente de alimentación con el LDO AMS1117

@kicad Revisa este esquemático y verifica que todo esté correcto

@kicad Genera un script para exportar BOM con precios de DigiKey

@kicad ¿Qué consideraciones debo tener para un diseño de alta velocidad?
```

## 📚 Base de Conocimiento

El agente está entrenado con:

### Documentación de KiCad
- Guías oficiales de KiCad 7, 8, y 9
- Tutoriales y ejemplos
- Referencia de Python API

### Estándares de la Industria
- IPC-2221 (Generic Standard on Printed Board Design)
- IPC-7351 (Land Pattern Standards)
- Best practices de diseño

### Especificaciones de Fabricantes
- **JLCPCB**: Capabilidades básicas y estándar
- **PCBWay**: Opciones y especificaciones
- **OSHPark**: Requisitos y limitaciones
- Y más...

### Ejemplos de Código
- Scripts de Python para automatización
- Plugins de KiCad
- Generadores de archivos
- Herramientas de análisis

## 🐛 Solución de Problemas

### El agente no reconoce un comando

```bash
# Actualizar el agente
npm update -g @kicad

# Verificar versión
kicad --version
```

### Error al analizar archivos

```bash
# Asegúrate de que el archivo existe
ls -la mi-proyecto.kicad_pcb

# Verifica que sea un archivo válido
kicad analyze mi-proyecto.kicad_pcb -v
```

### Scripts generados no funcionan

```bash
# Verifica que tengas KiCad instalado
kicad_version --help

# Ejecuta el script desde KiCad, no directamente con Python
# Tools → External Plugins → Tu Script
```

## 💡 Consejos y Trucos

### 1. Sé Específico en tus Preguntas

❌ Mal: "¿Cómo diseño un PCB?"
✅ Bien: "¿Cómo diseño un PCB de 4 capas con impedancia controlada de 50Ω para JLCPCB?"

### 2. Proporciona Contexto

❌ Mal: "¿Por qué falla el DRC?"
✅ Bien: "Tengo errores de clearance de 0.1mm en un área con vias de 0.3mm, ¿qué puedo hacer?"

### 3. Usa el Modo Chat para Consultas Complejas

```bash
kicad chat
# Luego puedes tener una conversación extendida
```

### 4. Combina Comandos

```bash
# Analizar y luego pedir optimizaciones
kicad analyze board.kicad_pcb
kicad ask "Optimiza este diseño para reducir costos de fabricación"
```

## 📞 Obtener Ayuda

- **Comandos**: `kicad --help`
- **Comando específico**: `kicad analyze --help`
- **GitHub Issues**: https://github.com/Maykhol10/AGENTES-IA/issues
- **Documentación**: https://github.com/Maykhol10/AGENTES-IA/blob/main/docs/

## 🚀 Próximos Pasos

1. ✅ Instala el agente
2. ✅ Prueba los comandos básicos
3. ✅ Usa el modo chat para una consulta compleja
4. ✅ Integra en tu flujo de trabajo diario
5. ✅ Contribuye con mejoras y ejemplos

---

¡Bienvenido al futuro del diseño de PCBs con IA! 🎉
