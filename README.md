# Portfólio · Klisman Gonçalves

https://operation-kgj.github.io/portfolio/

Site estático em [Astro](https://astro.build), em português e inglês. A cidade da abertura é desenhada em `<canvas>` por um script próprio, sem biblioteca de animação: os prédios são um gráfico de barras que se ordena sozinho.

## Rodar no computador

```bash
npm install
npm run dev
```

Abre em http://localhost:4321

## Adicionar um BI

1. Publique o relatório na Web pelo Power BI e copie o link. O link deixa os dados abertos a qualquer pessoa: use só dado público ou fictício.
2. Crie `src/content/projetos/<nome>.md` copiando um dos que já existem. Preencha os textos em português e, em `en:`, em inglês. Todo número leva o período.
3. Tire a foto do card (precisa do Microsoft Edge e do ffmpeg) e confira o resultado em `public/fotos/`:

   ```bash
   npm run foto -- <nome>
   ```

## Textos

Os textos ficam em `src/data/perfil.ts` e os rótulos de botões e menu em `src/i18n/ui.ts`, sempre nos dois idiomas. Se a frase de abertura mudar, refaça as imagens de compartilhamento com `npm run build` e `npm run og`.
