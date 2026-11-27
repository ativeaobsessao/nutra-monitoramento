import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parseViralUrl, normalizarAutor, logoViralUrl } from "../viral-posts.js";

test("reconhece a rede e padroniza o link", () => {
  assert.deepEqual(parseViralUrl("https://www.tiktok.com/@maria.fit/video/7301234567890123456?is_from_webapp=1"),
    { plataforma: "tiktok", url: "https://www.tiktok.com/@maria.fit/video/7301234567890123456", autor: "maria.fit" });
  assert.equal(parseViralUrl("vm.tiktok.com/ZMabc123/").url, "https://vm.tiktok.com/ZMabc123/");
  assert.equal(parseViralUrl("https://www.instagram.com/reel/C1abc-_9/?igsh=x").url, "https://www.instagram.com/p/C1abc-_9/");
  assert.equal(parseViralUrl("https://www.instagram.com/reels/C1abc-_9/").url, "https://www.instagram.com/p/C1abc-_9/");
  assert.equal(parseViralUrl("https://www.instagram.com/joao/p/C1abc/").autor, "joao");
  assert.equal(parseViralUrl("https://youtube.com/shorts/dQw4w9WgXcQ?si=1").url, "https://www.youtube.com/shorts/dQw4w9WgXcQ");
  assert.equal(parseViralUrl("https://youtu.be/dQw4w9WgXcQ").plataforma, "youtube");
});

test("recusa o que não é post das três redes", () => {
  for (const url of ["", "javascript:alert(1)", "https://www.tiktok.com/foryou", "https://www.instagram.com/",
    "https://www.instagram.com/reels/audio/123/", "https://www.youtube.com/", "https://evil.com/shorts/dQw4w9WgXcQ",
    "https://tiktok.com.evil.com/@a/video/1"]) {
    assert.equal(parseViralUrl(url), null, url);
  }
  assert.equal(normalizarAutor('<script>'), null);
  assert.equal(normalizarAutor("@ana"), "ana");
  assert.match(logoViralUrl("youtube"), /youtubeshorts\.svg$/);
});

test("dashboard segue a ordem ADS, posts virais, funis, histórico", async () => {
  const source = await readFile(new URL("../index.js", import.meta.url), "utf8");
  const dashboard = source.slice(source.indexOf('app.get("/dashboard"'));
  const titulos = ["📢 Mapeamento ADS</div>", "Mapeamento de Posts Virais no Orgânico</div>", "🔀 Mapeamento de Funis</div>", "📅 Histórico de Coletas</div>"];
  const posicoes = titulos.map(t => dashboard.indexOf(t));
  assert.ok(posicoes.every((p, i) => p > -1 && (i === 0 || p > posicoes[i - 1])), String(posicoes));
});

test("Dockerfile copia todo módulo local importado pelo servidor", async () => {
  const source = await readFile(new URL("../index.js", import.meta.url), "utf8");
  const docker = await readFile(new URL("../Dockerfile", import.meta.url), "utf8");
  for (const [, file] of source.matchAll(/from "\.\/([\w-]+\.js)"/g)) assert.ok(docker.includes(`COPY ${file} `), file);
});
