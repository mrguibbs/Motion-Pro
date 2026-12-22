<p align="center"><img src="docs/media/banner.webp" width="100%" alt="As palavras Motion Pro em pé num palco escuro enquanto a câmera passa voando"></p>

# Motion Pro

Transforme suas palavras, prints, logo e vídeos em vídeos 3D filmados por uma câmera que voa, feitos pelo [Claude Code](https://claude.com/claude-code) e renderizados no seu computador com [Node.js](https://nodejs.org), [FFmpeg](https://ffmpeg.org) e [Google Chrome](https://www.google.com/chrome/).

[English](README.md) · **Português**

<table>
  <tr>
    <td align="center"><img src="docs/media/starter.webp" width="230" alt="Exemplo vertical em palco escuro, verde-limão"></td>
    <td align="center"><img src="docs/media/pt-br.webp" width="230" alt="Exemplo vertical em português, palco claro, azul"></td>
    <td align="center"><img src="docs/media/your-files.webp" width="420" alt="Exemplo horizontal com logo, celular, imagens e vídeo"></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/starter/video.json">Vertical, noite</a></td>
    <td align="center"><a href="examples/pt-br/video.json">Português, dia</a></td>
    <td align="center"><a href="examples/your-files/video.json">Seus arquivos, horizontal</a></td>
  </tr>
</table>

Todos os vídeos acima foram feitos com este repositório. Os arquivos estão em [`examples/`](examples).

## ✨ O que você ganha

- **Um só plano, sem cortes.** Todas as cenas ficam no mesmo palco 3D, e a câmera voa de uma para a outra.
- **Suas coisas em 3D:** o print do seu app vira um celular, o logo em SVG vira um objeto sólido e o seu vídeo vira uma tela em que a câmera entra.
- **Nove cenas** para combinar, dois visuais (`night` e `day`), e a sua cor, nome, idioma e formato.
- **Som incluído:** ar, impactos e toques são gerados para o seu vídeo. Você pode colocar a sua música.
- **Nenhum serviço pago é necessário.** Tudo aqui renderiza no seu computador. O Claude Code precisa da conta dele.

## 🚀 Como instalar

### 1. Instale o que ele precisa

Você precisa do Node.js 22 ou mais novo, FFmpeg, Google Chrome, [Git](https://git-scm.com) e Claude Code.

**Mac**, com o [Homebrew](https://brew.sh):

```bash
brew install node ffmpeg git
```

**Windows**, no PowerShell:

```powershell
winget install OpenJS.NodeJS.LTS Gyan.FFmpeg Git.Git Google.Chrome
```

**Linux:** instale Node.js 22+, FFmpeg, Git e Chrome pelo gerenciador de pacotes.

> Testado em um Mac com chip Apple. Os comandos também foram escritos para Windows e Linux, mas ainda não foram testados neles.

### 2. Instale a skill

**Mac e Linux**

```bash
git clone https://github.com/mrguibbs/Motion-Pro.git ~/.claude/skills/motion-pro
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/mrguibbs/Motion-Pro.git "$HOME\.claude\skills\motion-pro"
```

### 3. Confira se está tudo pronto

```bash
node ~/.claude/skills/motion-pro/pro.mjs check
```

### 4. Peça um vídeo

Abra o Claude Code em qualquer pasta, comece uma sessão nova e escreva o que você quer:

```text
Use a motion-pro para fazer um vídeo vertical de 15 segundos sobre a minha
cafeteria. Minha cor é #00C2A8 e meu perfil é @minhacafeteria. Me mostre a prévia antes.
```

O Claude escreve as cenas, mostra uma imagem de prévia e entrega o `final.mp4`.

## 💬 Prompts para copiar

**Mostre seu app**

```text
Use a motion-pro para fazer um vídeo vertical de 15 segundos sobre o meu app. Os
prints estão nesta pasta. Mostre um no celular e os outros numa galeria.
```

**Comece com o seu logo**

```text
Use a motion-pro para fazer uma abertura de 6 segundos em 16:9. Comece com o
logo.svg em 3D e termine com @seunome. Palco claro, minha cor é #0057FF.
```

**Com o seu próprio vídeo**

```text
Use a motion-pro. Comece com um título 3D, entre voando no falando.mp4, coloque
legendas no que eu digo e saia para o meu nome. Mantenha a minha voz.
```

**Corrigir algo**

```text
Na cena 2 o texto está longo. Deixe com três palavras e fique um segundo a mais.
```

## 🎬 Como funciona

| Passo | O que acontece | Comando |
|---|---|---|
| 1. Escrever | Sua ideia vira uma lista de cenas no `video.json` | `new meu-video` |
| 2. Olhar | Uma imagem com todas as cenas, em segundos | `look meu-video` |
| 3. Rascunho | Um vídeo na metade do tamanho, para sentir o ritmo | `draft meu-video` |
| 4. Finalizar | O vídeo final com som, `final.mp4` | `make meu-video` |

## 🛠️ Usar sem o Claude

Também funciona à mão. Na pasta da skill:

```bash
node pro.mjs new meu-video
```

Abra `videos/meu-video/video.json` em qualquer editor de texto e troque as palavras. Depois:

```bash
node pro.mjs look videos/meu-video
```

```bash
node pro.mjs make videos/meu-video
```

## 🧩 As nove cenas

<p align="center"><img src="docs/media/scenes.jpg" width="100%" alt="Uma imagem de cada uma das nove cenas"></p>

| Cena | O que a câmera encontra |
|---|---|
| `title` | Letras sólidas que ficam em pé no palco |
| `flip` | Uma placa que vira: antes e depois |
| `number` | Um contador que gira e trava |
| `list` | Placas que se levantam, uma por item |
| `screen` | O seu print num celular ou numa janela |
| `gallery` | Uma fileira com as suas imagens |
| `logo` | O seu logo em SVG como objeto sólido |
| `clip` | O seu vídeo, em que ela entra voando |
| `end` | O seu nome, uma frase e um anel |

Todas as opções estão em [docs/SCENES.md](docs/SCENES.md), em inglês. A câmera, a luz e os tempos estão em [docs/STYLE.md](docs/STYLE.md).

## 🩹 Se algo der errado

| O que aparece | O que fazer |
|---|---|
| O Claude não usa a skill | Comece uma sessão nova e escreva "use a motion-pro" |
| `MISSING` na checagem | Instale o programa, abra um terminal novo e confira de novo |
| `Google Chrome not found` | Aponte `CHROME_PATH` para onde o Chrome está |
| `video.json has a typo` | Normalmente falta uma vírgula ou aspas. Peça ao Claude para corrigir |
| Texto pequeno demais | Use menos palavras ou divida as linhas com `\|` |
| Um rosto ficou cortado | Use `focus` na cena `clip`: 0 esquerda, 0.5 meio, 1 direita |
| `this SVG has no filled shapes` | Converta traços e textos em contornos no seu programa de design e exporte de novo |
| Está lento | Use `look` e `draft` enquanto trabalha e feche programas pesados |

Para atualizar, rode `git pull` na pasta da skill. Para remover, apague essa pasta.

## ⚠️ Câmera rápida

A câmera se move rápido entre as cenas e pode incomodar quem enjoa com movimento. Quando for importante, use menos cenas e um `seconds` maior.

## 🙏 Créditos

O palco, a câmera, as cenas, o som e os guias são do **[MrGuibbs](https://instagram.com/mrguibbs)**. O renderizador em `engine/` vem do **[motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing)**, de **[Tejas Makwana](https://x.com/makwanatejas170)**. O 3D usa [three.js](https://threejs.org). Todos estão em [NOTICE](NOTICE).

Este é um projeto independente. Não tem ligação com outros produtos ou pacotes de skills chamados "Motion Pro".

## 📄 Licença

[Apache-2.0](LICENSE). Os vídeos que você faz são seus. As partes em `vendor/` mantêm as próprias licenças abertas, listadas em [NOTICE](NOTICE).
