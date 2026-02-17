# Guía Skills

> Guía de aprendizaje de skills en [webreactiva.com](https://webreactiva.com)

Colección de **skills reutilizables** para agentes de IA de programación. Cada skill es un módulo autocontenido que amplía las capacidades de tu agente con conocimiento especializado, flujos de trabajo y plantillas.

## Skills disponibles

| Skill | Descripción |
|-------|-------------|
| **html-template-creator** | Crea plantillas HTML con CSS plano y JavaScript vanilla. Incluye templates de landing page y portfolio, además de un script para scaffolding de proyectos. |
| **readme-generator** | Genera o actualiza archivos README.md con estructura consistente y buenas prácticas de documentación. |
| **karpathy-coding-flow** | Coaching interactivo para adoptar flujos de trabajo agent-first en desarrollo, basado en las observaciones prácticas de Andrej Karpathy. |

## Estructura de un skill

```
skills/<nombre-del-skill>/
├── SKILL.md              # Definición del skill (obligatorio)
├── package.json          # Metadatos y declaración de recursos (opcional)
├── references/           # Documentación de referencia detallada (opcional)
├── assets/               # Plantillas y recursos estáticos (opcional)
└── scripts/              # Scripts auxiliares (opcional)
```

El archivo `SKILL.md` contiene un frontmatter YAML con el nombre y la descripción (que determina cuándo se activa el skill), seguido de las instrucciones completas que recibe el agente.

## Instalación

Los skills se instalan copiándolos en la carpeta correspondiente de tu agente. Hay dos modos:

- **Proyecto (local):** El skill solo está disponible en ese proyecto. Se copia dentro del directorio del proyecto.
- **Global:** El skill está disponible en todos tus proyectos. Se copia en una carpeta de tu directorio home.

### Instalación rápida con `skills-cli`

Si tienes [skills-cli](https://github.com/nichochar/skills) instalado:

```bash
# Instalar un skill concreto desde un repositorio
skills install <url-del-repositorio> --agent <nombre-del-agente>

# Ejemplo: instalar html-template-creator para Claude Code
skills install ./skills/html-template-creator --agent claude-code
```

### Instalación manual

Copia la carpeta del skill en la ruta correspondiente a tu agente.

---

### Claude Code

```bash
# Proyecto (local)
cp -r skills/html-template-creator .claude/skills/

# Global
cp -r skills/html-template-creator ~/.claude/skills/
```

---

### Cursor

```bash
# Proyecto (local)
cp -r skills/html-template-creator .cursor/skills/

# Global
cp -r skills/html-template-creator ~/.cursor/skills/
```

---

### GitHub Copilot

```bash
# Proyecto (local)
cp -r skills/html-template-creator .agents/skills/

# Global
cp -r skills/html-template-creator ~/.copilot/skills/
```

---

### Windsurf

```bash
# Proyecto (local)
cp -r skills/html-template-creator .windsurf/skills/

# Global
cp -r skills/html-template-creator ~/.codeium/windsurf/skills/
```

---

### Cline

```bash
# Proyecto (local)
cp -r skills/html-template-creator .cline/skills/

# Global
cp -r skills/html-template-creator ~/.cline/skills/
```

---

### Gemini CLI

```bash
# Proyecto (local)
cp -r skills/html-template-creator .agents/skills/

# Global
cp -r skills/html-template-creator ~/.gemini/skills/
```

---

### Codex (OpenAI)

```bash
# Proyecto (local)
cp -r skills/html-template-creator .agents/skills/

# Global
cp -r skills/html-template-creator ~/.codex/skills/
```

---

### Continue

```bash
# Proyecto (local)
cp -r skills/html-template-creator .continue/skills/

# Global
cp -r skills/html-template-creator ~/.continue/skills/
```

---

### Roo Code

```bash
# Proyecto (local)
cp -r skills/html-template-creator .roo/skills/

# Global
cp -r skills/html-template-creator ~/.roo/skills/
```

---

### Amp

```bash
# Proyecto (local)
cp -r skills/html-template-creator .agents/skills/

# Global
cp -r skills/html-template-creator ~/.config/agents/skills/
```

---

### Tabla resumen de rutas

| Agente | `--agent` | Ruta proyecto (local) | Ruta global |
|--------|-----------|----------------------|-------------|
| Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `cursor` | `.cursor/skills/` | `~/.cursor/skills/` |
| GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.copilot/skills/` |
| Windsurf | `windsurf` | `.windsurf/skills/` | `~/.codeium/windsurf/skills/` |
| Cline | `cline` | `.cline/skills/` | `~/.cline/skills/` |
| Gemini CLI | `gemini-cli` | `.agents/skills/` | `~/.gemini/skills/` |
| Codex | `codex` | `.agents/skills/` | `~/.codex/skills/` |
| Continue | `continue` | `.continue/skills/` | `~/.continue/skills/` |
| Roo Code | `roo` | `.roo/skills/` | `~/.roo/skills/` |
| Amp | `amp` | `.agents/skills/` | `~/.config/agents/skills/` |

## Crear un skill nuevo

1. Crea una carpeta dentro de `skills/` con el nombre en kebab-case.
2. Añade un archivo `SKILL.md` con el frontmatter YAML:

```yaml
---
name: mi-skill
description: Descripción de qué hace y cuándo debe activarse.
---

# Mi Skill

Instrucciones que recibirá el agente cuando se active este skill.
```

3. Opcionalmente añade `references/`, `assets/`, `scripts/` y un `package.json`.

## Licencia

MIT
