<p align="center">
  <img src="./assets/antigravity.svg" alt="Antigravity" width="76" />
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./assets/remotion.svg" alt="Remotion" width="76" />
</p>

<h1 align="center">Remotion Studio MCP Pro — Plugin &amp; Skill para Antigravity</h1>

<p align="center">
  Suite completa para editar vídeos com IA no <strong>Remotion Studio</strong> via <strong>Streamable HTTP MCP</strong>: corte automático de silêncios com FFmpeg, legendas via Whisper, transições, zoom de foco, ducking de áudio, presets minimalistas, gerador de thumbnail, renderização assíncrona em fila e conversão direta para <code>.tsx</code> editável.
</p>

<p align="center">
  <img src="./assets/badges/antigravity.svg" alt="Antigravity Plugin + Skill" />
  <img src="./assets/badges/remotion.svg" alt="Remotion 4.x" />
  <img src="./assets/badges/mcp.svg" alt="MCP Streamable HTTP" />
  <img src="./assets/badges/node.svg" alt="Node.js 20+ LTS" />
  <img src="./assets/badges/license.svg" alt="MIT License" />
</p>

---

## Novidades da versão Pro (v3.0.0)

- **Corte automático de silêncios (`auto_trim_silence`):** analisa pausas com `ffmpeg silencedetect` no SSD do servidor e gera os clipes cortados automaticamente (com transições opcionais `fade`, `slide-left`, `slide-up`, `zoom`).
- **Legendas automáticas com Whisper (`transcribe_video` + `upsert_caption`):** integração com `@remotion/install-whisper-cpp` para transcrever fala e posicionar legendas minimalistas sincronizadas na timeline.
- **Ducking de música & Zoom de foco:** redução automática do volume da trilha durante trechos falados (`duckRanges` / `duckVolume`) e zoom suave direcionado por clipe (`zoomFocus`).
- **Biblioteca de Presets (`Elements`):** `LowerThirdMinimal`, `FocusZoomFrame`, `MinimalIntroOutro` e `YouTubeThumbnail` (`1280×720`) prontos e 100% editáveis via **Zod `schema` + Props (`{}`)** no Remotion Studio.
- **Timeline JSON → TSX editável (`bake_timeline_to_tsx`):** converte a `TimelineEditor` em um arquivo `.tsx` independente com `<Sequence name="...">` explícitos para você arrastar, dividir (`Split`) e editar cada barra direto na timeline do Studio.
- **Renderização assíncrona em fila (`start_render` / `get_render_status`):** renderiza vídeos longos sem timeout HTTP e acompanha o progresso em `%`.
- **Segurança opcional (`MCP_AUTH_TOKEN`):** proteção via `Authorization: Bearer <token>` no endpoint `/mcp`.
- **CI no GitHub Actions:** validação automática de sintaxe JS e manifestos JSON (`.github/workflows/ci.yml`).

---

## Arquitetura

```mermaid
flowchart LR
    A["Antigravity (Plugin + Skill + Regras)"] -->|Streamable HTTP POST /mcp + Bearer Auth| B["remotion-studio-mcp v3.0.0"]
    B -->|TSX / Root.tsx / timeline.json / bake| C["Remotion Studio (npm run dev)"]
    B -->|ffprobe / silencedetect / frames| D["Mídias em studio/public/"]
    B -->|Whisper.cpp| E["Legendas Sincronizadas"]
    B -->|Fila assíncrona + still| F["Vídeos MP4 & Thumbnails PNG"]
    C -->|Hot reload ao vivo| G["Timeline Nomeada & Props Editáveis"]
```

---

## Estrutura do Repositório

```text
remotion-studio-mcp-pro/
├── .github/workflows/ci.yml        # Validação automática (Node 22)
├── assets/                         # Logos e badges em SVG
├── mcp-server/                     # Servidor MCP Streamable HTTP (v3.0.0)
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js               # 27 ferramentas MCP (/mcp e /health)
│       └── timelineSchema.js       # Schema Zod com transições, zoom, legendas e ducking
├── plugin/                         # Plugin para o Antigravity
│   ├── plugin.json
│   ├── mcp_config.example.json
│   ├── rules/AGENTS.md             # Regras obrigatórias (camadas nomeadas + editabilidade)
│   └── skills/remotion-studio-mcp/
│       └── SKILL.md
└── studio-template/                # Componentes e launcher para seu projeto Remotion
    ├── scripts/dev.mjs             # Sobe MCP + Remotion Studio juntos no npm run dev
    └── src/
        ├── TimelineEditorComposition.tsx
        ├── Root.example.tsx
        ├── components/presets/
        │   ├── LowerThirdMinimal.tsx
        │   ├── FocusZoomFrame.tsx
        │   ├── MinimalIntroOutro.tsx
        │   └── YouTubeThumbnail.tsx
        └── data/
            ├── timelineSchema.ts
            └── timeline.example.json
```

---

## Instalação Rápida

### 1. Pré-requisitos
- **Node.js 20 LTS ou 22 LTS**
- **FFmpeg** e **ffprobe** no `PATH`
- Projeto **Remotion 4.x** (ex.: `npx create-video@latest studio`)

### 2. Servidor MCP (na máquina/servidor onde fica o Remotion)

```bash
cp -r mcp-server /caminho/para/Remotion/mcp-server
cd /caminho/para/Remotion/mcp-server
cp .env.example .env
npm install
npm start
```

Configure o `.env` conforme seu ambiente:

```env
PORT=3333
HOST=0.0.0.0
MCP_AUTH_TOKEN=seu-token-secreto-opcional
STUDIO_DIR=../studio
EXPORT_DIR=../studio/exports
IMPORT_ROOT_DIR=
WHISPER_CPP_VERSION=1.5.5
```

Para iniciar **MCP + Remotion Studio juntos** com um único `npm run dev`, copie `studio-template/scripts/dev.mjs` para `studio/scripts/dev.mjs` e ajuste o `package.json` do `studio`:

```json
"scripts": {
  "dev": "node scripts/dev.mjs",
  "start": "node scripts/dev.mjs",
  "studio": "remotion studio"
}
```

### 3. Copiar os Presets e a `TimelineEditor` para `studio/`
1. Copie `studio-template/src/components/presets/` para `studio/src/components/presets/`.
2. Copie `studio-template/src/TimelineEditorComposition.tsx` para `studio/src/`.
3. Copie `studio-template/src/data/timelineSchema.ts` e `timeline.example.json` (como `timeline.json`) para `studio/src/data/`.
4. Registre as composições e presets em `studio/src/Root.tsx` conforme `studio-template/src/Root.example.tsx` (com `"resolveJsonModule": true` no `tsconfig.json`).

### 4. Instalar o Plugin no Antigravity

Copie `plugin/` para `~/.gemini/config/plugins/remotion-studio-mcp/`:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.gemini\config\plugins" | Out-Null
Copy-Item -Recurse .\plugin "$env:USERPROFILE\.gemini\config\plugins\remotion-studio-mcp"
Copy-Item "$env:USERPROFILE\.gemini\config\plugins\remotion-studio-mcp\mcp_config.example.json" `
          "$env:USERPROFILE\.gemini\config\plugins\remotion-studio-mcp\mcp_config.json"
```

Se configurou `MCP_AUTH_TOKEN` no `.env`, adicione o header `Authorization` no `mcp_config.json`:

```json
{
  "mcpServers": {
    "remotion-studio": {
      "url": "http://SEU_IP_OU_LOCALHOST:3333/mcp",
      "headers": {
        "Authorization": "Bearer seu-token-secreto-opcional"
      }
    }
  }
}
```

---

## Referência das 27 Ferramentas MCP

### Código, Composições & Studio
| Tool | Descrição |
|---|---|
| `list_project_files` | Lista arquivos em `studio/src/` e configs |
| `read_project_file` | Lê arquivos `.tsx`, `.ts`, `.json` ou configs |
| `write_project_file` | Cria ou sobrescreve arquivos em `studio/src/` |
| `edit_project_file` | Substitui trechos exatos sem reescrever o arquivo todo |
| `create_composition` | Cria novo `.tsx` com Zod `schema` + `defaultProps` + `<Sequence name="...">` no `Root.tsx` |
| `bake_timeline_to_tsx` | Converte `timeline.json` em `.tsx` com blocos `<Sequence name="...">` editáveis na timeline |
| `list_compositions` | Lista todas as composições registradas |
| `check_types` | Executa `tsc --noEmit` no servidor |

### Mídia, Automação de Silêncio & Whisper
| Tool | Descrição |
|---|---|
| `list_assets` | Lista mídias em `studio/public/` |
| `import_media_from_drive` | Copia mídia de `IMPORT_ROOT_DIR` direto para `studio/public/` |
| `inspect_media` | Probe com `ffprobe` (duração, resolução, FPS, áudio) |
| `extract_frames` | Gera folha de contato JPEG com `ffmpeg` para inspeção visual |
| `auto_trim_silence` | Detecta pausas (`silencedetect`) e gera/aplica cortes automáticos com transições |
| `transcribe_video` | Transcreve fala com `@remotion/install-whisper-cpp` e aplica legendas na timeline |

### `TimelineEditor` (JSON + Props `{}`)
| Tool | Descrição |
|---|---|
| `get_timeline` / `set_timeline` | Lê ou substitui `src/data/timeline.json` |
| `upsert_clip` / `remove_clip` | Gerencia clipes com `transition` e `zoomFocus` |
| `upsert_text` / `remove_text` | Gerencia textos minimalistas animados |
| `upsert_caption` / `remove_caption` | Gerencia legendas sincronizadas |
| `upsert_audio_track` | Gerencia áudio com `fadeInFrames`, `fadeOutFrames` e *ducking* (`duckRanges`) |
| `set_color_grade` | Ajusta `brightness`, `contrast`, `saturate` e `vignette` |

### Preview, Thumbnails & Render Assíncrono
| Tool | Descrição |
|---|---|
| `capture_frame` | Executa `remotion still` de qualquer `compositionId` e retorna a imagem PNG |
| `render_thumbnail` | Gera thumbnail `1280×720` via `YouTubeThumbnail` (com retorno em imagem) |
| `start_render` / `get_render_status` / `list_render_jobs` | Fila assíncrona em segundo plano com progresso em `%` (ideal para vídeos longos) |
| `render_video` | Render síncrono rápido para clipes curtos |

---

## Licença

Distribuído sob a licença [MIT](LICENSE).
