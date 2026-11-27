# Posts virais: tags de nicho, idioma e GEO

Status em 27/11/2026: desenho definido, **ainda não implementado**.

## Objetivo
Saber de que nicho é cada post viral salvo, em qual idioma e GEO, sem perder a rapidez de salvar.

## Nichos: tocar ou digitar
Nichos iniciais: **Emagrecimento, Diabetes, Menopausa, Renda extra, Rejuvenescimento, Relacionamento**.

Há duas formas, as duas sempre visíveis no cartão:
1. **Tocar** em uma pílula.
2. **Digitar** no campo "Ou digite outro nicho" e apertar Enter ou "Salvar".

```
┌ Salvar post viral ────────────────── – ┐
│ tiktok.com/@perfil/video/730…          │
│ Idioma: Inglês ▾          GEO: US ▾    │
│                                        │
│ NICHO: toque em um                     │
│ (Emagrecimento) (Diabetes) (Menopausa) │
│ (Renda extra) (Rejuvenescimento)       │
│ (Relacionamento)                       │
│                                        │
│ Ou digite outro nicho:                 │
│ [ Digite aqui…              ] [Salvar] │
└────────────────────────────────────────┘
```

Para manter organizado:
- Ao digitar, o campo sugere os nichos que já existem.
- Maiúsculas, acentos e espaços sobrando não criam nicho novo ("emagrecimento " = "Emagrecimento").
- Nicho novo vira pílula para toda a equipe.
- No admin dá para renomear, juntar duplicados (ex.: "Emagrecer" em "Emagrecimento") e ocultar.

A lista fica no servidor; a extensão baixa e guarda cópia. Nicho novo não exige atualizar a extensão.

Os rastreamentos (`pages.nicho`) usam texto livre hoje. Unificar é um passo posterior, opcional.

## Cartão na página (extensão)
- Aparece no TikTok, Instagram e YouTube Shorts quando a extensão está ligada e um post está identificado (post aberto, Reels, Shorts ou o vídeo no meio do feed).
- Canto inferior direito, pequeno, pode ser minimizado (a escolha fica lembrada), some em tela cheia.
- Tocar na pílula salva direto (proposta); depois mostra "Salvo" e "Desfazer".
- Post já salvo: o cartão avisa e mostra o nicho atual; escolher outro corrige.
- Estilo isolado (Shadow DOM).

## Idioma e GEO
- Idioma: detector nativo do Chrome (`chrome.i18n.detectLanguage`) sobre a legenda. Legenda curta, só hashtags ou emojis = escolha manual. Mede a legenda, não o áudio.
- GEO: não dá para deduzir do idioma (inglês pode ser EUA, Reino Unido, Canadá, Austrália). Manual, começa em US e lembra o último. Investigar se o TikTok expõe o país nos dados da página (não verificado).

## Servidor (nutra-monitoramento)
- Tabela `nichos` (nome único após normalização, ativo).
- `posts_virais`: colunas opcionais `nicho_id`, `idioma`, `geo`, `legenda`. Posts antigos ficam "Sem nicho".
- `GET /api/nichos`; consulta dos posts já salvos; `POST /api/virais` aceita os campos novos (nicho por nome, criado se não existir) e atualiza as tags de um link existente.
- Admin: gerenciar nichos; editar nicho, idioma e GEO de cada post.
- Dashboard: filtro por nicho e idioma; cada cartão mostra logo da rede + nicho + idioma/GEO.
- Tabelas criadas automaticamente na inicialização.

## Extensão (vivalabs-extension)
- Novo content script do cartão; incluir tiktok.com e youtube.com no manifest.
- Reaproveitar `viral_url.js`, `viral_page.js` e `viral_outbox.js`.

## Ordem de implementação
1. Servidor (campos opcionais, compatível com a extensão atual).
2. Extensão.
3. Teste nos sites reais antes de repassar à equipe.

## Risco
Mudanças de layout do TikTok/Instagram podem quebrar a leitura do feed e da legenda. Na dúvida, o cartão não salva post errado: pede para abrir o post.

## A confirmar antes de implementar
1. Tocar na pílula salva direto (proposta) ou exige "Salvar".
2. O ícone da extensão deixa de salvar sozinho (proposta) ou continua.

## Fora do escopo
Redes chinesas e russa, crawlers, métricas de visualizações.
