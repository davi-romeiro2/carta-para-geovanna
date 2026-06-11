# 💙 Carta para Geovanna

Site de dia dos namorados feito por **Davi Alves Romeiro** para **Geovanna Campos Ferreira**.

---

## ✅ O que já está pronto

- Layout responsivo (perfeito pra mobile 📱)
- Paleta azul escuro (`#0a1628`) com toques de dourado apagado
- Envelope animado que abre ao tocar
- Estrelinhas flutuando no fundo
- Polaroids com efeito sépia azul, aparecendo conforme o scroll
- Linha do tempo com 3 marcos
- Cartão "próximo capítulo: a gente"
- Efeito máquina de escrever no parágrafo final
- Assinatura + data

## 📝 O que VOCÊ precisa fazer

### 1. Colocar as fotos

Renomeie as fotos do casal para:

- `foto-01.jpg` — primeira foto (logo depois do "Geovanna,")
- `foto-02.jpg` — primeiro encontro / o começo
- `foto-03.jpg` — momento marcante / virada de chave
- `foto-04.jpg` — nosso lugar favorito

E coloque todas dentro da pasta `fotos/`.

> 💡 **Dica**: fotos em paisagem (horizontais) ficam melhores no Polaroid do que fotos em retrato. Se puder, escolha fotos bem iluminadas, com o azul aparecendo (céu, mar, roupa...).

### 2. Escrever a carta

Abra o arquivo `index.html` em qualquer editor (VS Code, Bloco de Notas, etc.) e procure pelos textos entre `[colchetes]`. São os lugares onde você escreve o que sentir.

Tem **6 trechos pra escrever**:

1. A primeira frase da carta (logo depois do "Geovanna,")
2. O parágrafo depois da primeira Polaroid
3. O marco 1 — o primeiro encontro
4. O marco 2 — o momento que virou tudo de cabeça pra baixo
5. O marco 3 — o nosso lugar favorito
6. O cartão "próximo capítulo: a gente" (a promessa pro futuro)

> 💡 O último parágrafo (depois do marco 3) tem efeito de **máquina de escrever** — só escrever e tirar os colchetes que ele anima sozinho. ✨

### 3. Testar localmente

Antes de publicar, dá pra testar abrindo o `index.html` direto no navegador (duplo clique).

### 4. Colocar no ar (GitHub Pages)

#### Passo a passo:

```bash
# 1. Crie um repositório novo no GitHub chamado:
#    "carta-para-geovanna"  (ou o nome que quiser, mas SEM acentos)

# 2. No terminal, dentro desta pasta:
git init
git add .
git commit -m "💙 primeira versão"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/carta-para-geovanna.git
git push -u origin main

# 3. No GitHub:
#    - Vá no repositório
#    - Settings → Pages
#    - Em "Source", escolha "main" / "root"
#    - Save
#    - Espere 1-2 min e acesse:
#    https://SEU-USUARIO.github.io/carta-para-geovanna
```

## 🎨 Ajustes rápidos

Se quiser mudar a cor azul, edite o `:root` no `style.css`:

```css
--azul-fundo:      #0a1628;   /* azul principal */
--dourado:         #c9a96a;   /* cor de destaque */
```

## 🛠️ Estrutura

```
carta-para-geovanna/
├── index.html        ← estrutura
├── style.css         ← visual
├── script.js         ← animações
├── fotos/            ← coloque as fotos aqui
├── assets/           ← (vazio, reservado pra futuro)
└── README.md         ← este arquivo
```

---

Feito com poucas horas de sono, vários cafés e muito amor. ☕💙
— Davi
