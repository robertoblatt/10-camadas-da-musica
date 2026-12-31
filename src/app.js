import { levels, referenceVideo } from "./data.js";

const nav = document.querySelector("#level-nav");
const homeView = document.querySelector("#home-view");
const levelView = document.querySelector("#level-view");
const levelContent = document.querySelector("#level-content");
const themeToggle = document.querySelector("#theme-toggle");
let currentLevel = 1;

const storageKey = "dez-camadas-da-musica-v1";
const readStore = () => {
  try { return JSON.parse(localStorage.getItem(storageKey) || "{}"); }
  catch { return {}; }
};
const store = readStore();
const saveStore = () => localStorage.setItem(storageKey, JSON.stringify(store));
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

const LEVEL_ICON_MARKS = {
  1: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  2: '<path d="M3 7.5c2.2-2 4.2-2 6.4 0s4.2 2 6.4 0 4.2-2 5.2-1.1"/><path d="M3 12c2.2-2 4.2-2 6.4 0s4.2 2 6.4 0 4.2-2 5.2-1.1"/><path d="M3 16.5c2.2-2 4.2-2 6.4 0s4.2 2 6.4 0 4.2-2 5.2-1.1"/>',
  3: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.2" ry="9"/><path d="M3.5 9h17M3.5 15h17"/>',
  4: '<path d="M4 17c3-8 5-10 8-7s4 7 8 1"/><path d="m16.5 10.5 3.5.5-.5 3.5"/><circle cx="4" cy="17" r="1.3" fill="currentColor" stroke="none"/>',
  5: '<path d="M3 12h3l2-5 4 10 3-8 2 3h4"/><path d="M5 4.5c2-1.5 4-1.5 6 0M13 19.5c2 1.5 4 1.5 6 0"/>',
  6: '<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3z"/><path d="M12 2v2M22 12h-2M12 22v-2M2 12h2"/>',
  7: '<circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="7" r="2.2"/><circle cx="12" cy="17" r="2.2"/><path d="M8 8.5 10.5 15M16 8.5 13.5 15M8.5 7h7"/>',
  8: '<path d="m13.5 2.8-8 10h5l-.5 8.4 8-11h-5z"/>',
  9: '<path d="M4 19c1-5 3-8 6-8 2.2 0 2.5 3 4.5 3 2 0 3-3 5.5-8"/><circle cx="4" cy="19" r="1.6"/><circle cx="10" cy="11" r="1.6"/><circle cx="14.5" cy="14" r="1.6"/><circle cx="20" cy="6" r="1.6"/>',
  10: '<path d="M6.5 17.5h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.5-1 4.5 4.5 0 0 0 0 9z"/><path d="m17.5 3 .7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>'
};

function levelIcon(number) {
  return `<svg class="level-icon-art" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LEVEL_ICON_MARKS[number] || ""}</svg>`;
}

function renderNav() {
  nav.innerHTML = levels.map(level => `
    <button class="level-link ${level.number === currentLevel ? "active" : ""}" data-level="${level.number}" type="button" aria-label="Nível ${level.number}: ${escapeHTML(level.title)}" title="${escapeHTML(level.title)}">
      <span class="level-symbol" aria-hidden="true">${levelIcon(level.number)}</span>
      <span class="level-num" aria-hidden="true">${String(level.number).padStart(2,"0")}</span>
      <span class="level-name"><strong class="level-keyword-nav">${escapeHTML(level.keyword)}</strong><small class="level-title-nav">${escapeHTML(level.title)}</small></span>
    </button>`).join("");
  nav.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => showLevel(Number(button.dataset.level)));
  });
}

function showHome() {
  homeView.hidden = false;
  levelView.hidden = true;
  nav.querySelectorAll(".level-link").forEach(button => button.classList.remove("active"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function exampleMarkup(level, example, index, alt = false) {
  const id = `n${level.number}-${alt ? "alt-" : ""}${index}`;
  const answer = store[id]?.answer || "";
  const comparison = store[id]?.comparison || "";
  const listenedSeconds = Number(store[id]?.verifiedListeningSeconds || 0);
  const listeningGate = Boolean(example.anonymous && example.audioPath);
  const identityReady = answer.trim().length > 0 && (!listeningGate || listenedSeconds >= 60);
  const identified = !example.anonymous || (Boolean(store[id]?.revealed) && identityReady);
  const heading = example.anonymous && !identified
    ? "Exemplo musical — identificação reservada"
    : [example.composer, example.title].filter(Boolean).join(" — ");
  const player = example.audioPath
    ? `<div class="audio-shell"><div class="player-caption">${example.anonymous ? "Escuta sem identificação" : "Arquivo de áudio"}</div><audio controls preload="metadata" data-audio-id="${id}" src="./${escapeHTML(example.audioPath)}"></audio>${listeningGate ? `<p class="listening-progress" data-listening-progress="${id}">${Math.min(60, Math.floor(listenedSeconds))} de 60 segundos de escuta concluídos.</p>` : ""}<div class="audio-missing" hidden>Não foi possível carregar este áudio. Verifique a conexão ou tente novamente mais tarde.</div></div>`
    : example.youtubeId
      ? `<div class="video-wrap"><iframe class="player-frame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(example.youtubeId)}?rel=0${example.youtubeStart ? `&start=${Number(example.youtubeStart)}` : ""}" title="Vídeo musical" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><a class="video-fallback" href="https://www.youtube.com/watch?v=${encodeURIComponent(example.youtubeId)}" target="_blank" rel="noopener noreferrer">Abrir no YouTube</a></div>`
      : `<div class="player-placeholder">Link individual do vídeo ainda pendente de conferência. O endereço não será inventado.</div>`;
  const hasObservations = Boolean(example.observations);
  const unlocked = answer.trim().length > 0;
  const revealButton = hasObservations
    ? `<button class="record-button reveal-observations" data-id="${id}" ${unlocked ? "" : "disabled"} type="button">${store[id]?.observationsOpen ? "Ocultar observações de Nahre Sol" : "Revelar observações de Nahre Sol"}</button>`
    : "";
  const observations = store[id]?.observationsOpen && unlocked
    ? `<div class="observations"><h4>O que Nahre Sol observa</h4><p class="observation-note">Síntese didática das observações da pesquisadora, não uma transcrição literal.</p><p>${escapeHTML(example.observations)}</p><div class="compare-box"><strong>Compare com sua primeira impressão</strong><textarea data-comparison="${id}" rows="3" placeholder="O que coincide? O que você percebeu de outra maneira?">${escapeHTML(comparison)}</textarea><button class="record-button save-comparison" data-id="${id}" type="button">Salvar comparação</button></div></div>`
    : "";
  const revealIdentity = example.anonymous
    ? `<button class="record-button reveal-identity" data-id="${id}" ${identityReady ? "" : "disabled"} type="button">${identified ? "Ocultar identificação" : "Revelar identificação da obra"}</button>${listeningGate && !identityReady ? `<p class="identity-lock-note" data-identity-lock="${id}">${answer.trim() ? "A identificação será liberada depois de completar 60 segundos de reprodução efetiva." : "Escute pelo menos 60 segundos e salve sua impressão para revelar a identificação."}</p>` : ""}`
    : "";
  const revelation = identified && example.revelation
    ? `<section class="revelation-panel" aria-label="Identificação e contexto da obra">
        <header class="revelation-header"><h3>${escapeHTML(example.revelation.heading)}</h3><p>${escapeHTML(example.revelation.subtitle)}</p></header>
        <div class="revelation-sections">
          ${example.revelation.sections.map(section => `<section class="revelation-section"><h4>${escapeHTML(section.title)}</h4><p>${escapeHTML(section.body)}</p></section>`).join("")}
        </div>
        <div class="revelation-reflection">
          <div class="revelation-reflection-kicker">UMA SEGUNDA REFLEXÃO · ENTRE A INTENÇÃO E A “SUA” PERCEPÇÃO</div>
          <h4>E agora, depois de conhecer a obra...</h4>
          <p class="reflection-question">${escapeHTML(example.revelation.reflectionPrompt)}</p>
          <p class="reflection-followup">${escapeHTML(example.revelation.reflectionFollowup)}</p>
          <label class="form-label" for="reflection-${id}">Registre sua segunda reflexão</label>
          <textarea id="reflection-${id}" data-reflection="${id}" rows="4" placeholder="O que mudou, se algo mudou, depois de conhecer a obra?">${escapeHTML(store[id]?.postRevealReflection || "")}</textarea>
          <button class="record-button save-reflection" data-id="${id}" type="button">${store[id]?.postRevealReflection ? "Atualizar segunda reflexão" : "Salvar segunda reflexão"}</button>
          <span class="record-status reflection-status" id="reflection-status-${id}">${store[id]?.postRevealReflection ? "Segunda reflexão salva neste navegador." : ""}</span>
        </div>
      </section>`
    : "";
  return `
    <article class="example-card" id="${id}">
      <div class="example-heading"><div><div class="example-index">${alt ? "COMPLEMENTAR" : `EXEMPLO ${index}`}</div><h3 class="example-title">${escapeHTML(heading)}</h3><p class="example-credit">${example.anonymous && !identified ? "A identificação será revelada somente depois da escuta." : escapeHTML(example.performer || "")}</p></div></div>
      ${player}
      <label class="form-label" for="answer-${id}">Registre sua percepção antes de consultar as observações</label>
      <textarea id="answer-${id}" data-answer="${id}" rows="4" placeholder="Escreva livremente o que você percebeu...">${escapeHTML(answer)}</textarea>
      <button class="record-button save-answer ${answer ? "is-saved" : ""}" data-id="${id}" type="button">${answer ? "✓ Impressão salva · Atualizar" : "Salvar minha impressão"}</button>
      <span class="record-status ${answer ? "is-visible" : ""}" id="status-${id}" role="status" aria-live="polite">${answer ? "✓ Impressão salva com sucesso neste navegador." : ""}</span>
      ${revealButton}
      ${observations}
      ${revealIdentity}
      ${revelation}
    </article>`;
}

function contributionMarkup(level) {
  return `
    <section class="contribution-card contribution-card-compact">
      <div class="level-kicker">PARTICIPAÇÃO OPCIONAL</div>
      <details class="contribution-details">
        <summary>
          <span><strong>Compartilhe uma música, se quiser</strong><small>Uma contribuição livre, sem obrigação de preencher.</small></span>
          <span class="contribution-toggle" aria-hidden="true">＋</span>
        </summary>
        <div class="contribution-fields">
          <p class="section-description">Se quiser, indique uma música relacionada a este nível e conte brevemente por que a escolheu. Você pode seguir o percurso normalmente sem participar desta etapa.</p>
          <div class="form-grid">
            <div class="form-field"><label for="contrib-title">Título da música</label><input id="contrib-title" type="text" placeholder="Título"></div>
            <div class="form-field"><label for="contrib-artist">Intérprete / compositor</label><input id="contrib-artist" type="text" placeholder="Nome do artista"></div>
            <div class="form-field full"><label for="contrib-link">Link da música</label><input id="contrib-link" type="url" placeholder="https://..."></div>
            <div class="form-field full"><label for="contrib-file">Ou selecione um arquivo de áudio</label><input class="file-input" id="contrib-file" type="file" accept="audio/*"></div>
            <div class="form-field full"><label for="contrib-note">Por que você escolheu esta música? (opcional)</label><textarea id="contrib-note" rows="2" placeholder="Sua reflexão, se quiser..."></textarea></div>
          </div>
          <button class="record-button" id="save-contribution" type="button">Registrar contribuição neste dispositivo</button>
          <p class="local-only-note">Nesta versão, o registro fica apenas neste navegador. O arquivo selecionado não é enviado ao servidor; o envio coletivo ainda depende de uma base de dados.</p>
        </div>
      </details>
    </section>`;
}

function analysisClipMarkup(level, example, index) {
  const label = example.anonymous
    ? `Exemplo ${index} — identificação reservada`
    : [example.composer, example.title].filter(Boolean).join(" — ");
  const start = Number.isInteger(example.commentaryStart) ? example.commentaryStart : null;
  const end = Number.isInteger(example.commentaryEnd) ? example.commentaryEnd : null;
  const hasValidRange = start !== null && end !== null && end > start;
  const player = hasValidRange
    ? `<div class="video-wrap"><iframe class="player-frame" src="https://www.youtube-nocookie.com/embed/${referenceVideo.replace("https://youtu.be/", "")}?start=${start}&end=${end}&rel=0" title="Comentário de Nahre Sol — ${escapeHTML(label)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><a class="video-fallback" href="https://youtu.be/blWnqtNxhYA?t=${start}" target="_blank" rel="noopener noreferrer">Abrir este trecho no YouTube</a></div>`
    : `<div class="commentary-clip-pending"><span class="clip-status">Marcação do trecho em conferência</span><p>O ponto exato em que Nahre Sol comenta este exemplo ainda precisa ser confirmado. O vídeo integral não será reproduzido aqui como substituto do trecho.</p></div>`;
  return `
    <article class="commentary-clip-card">
      <div class="commentary-clip-heading">
        <span class="commentary-clip-number">EXEMPLO ${index}</span>
        <h3>${escapeHTML(label)}</h3>
      </div>
      ${player}
    </article>`;
}

function analysisVideoMarkup(level) {
  const total = level.examples.length;
  const saved = level.examples.reduce((count, example, index) => {
    const id = `n${level.number}-${index + 1}`;
    return count + (store[id]?.answer?.trim() ? 1 : 0);
  }, 0);
  const complete = saved === total;
  if (!complete) {
    return `
      <section class="analysis-video-section analysis-video-locked" aria-labelledby="analysis-video-heading">
        <div class="level-kicker">SEGUNDA ESCUTA · VÍDEO DA PESQUISADORA</div>
        <h2 class="section-heading" id="analysis-video-heading">Veja como Nahre Sol analisa estes exemplos</h2>
        <p>Depois de registrar sua impressão em todos os ${total} ${total === 1 ? "exemplo" : "exemplos"} deste nível, serão liberados, aqui embaixo, os trechos correspondentes do vídeo original — um trecho para cada música.</p>
        <div class="analysis-progress" role="status">
          <span class="analysis-progress-label">${saved} de ${total} impressões registradas</span>
          <span class="analysis-progress-track"><span style="width:${Math.round(saved / total * 100)}%"></span></span>
        </div>
      </section>`;
  }
  return `
    <section class="analysis-video-section" aria-labelledby="analysis-video-heading">
      <div class="level-kicker">SEGUNDA ESCUTA · VÍDEO DA PESQUISADORA</div>
      <h2 class="section-heading" id="analysis-video-heading">Como Nahre Sol analisa estes exemplos</h2>
      <p class="analysis-video-intro">Você registrou suas impressões em todos os exemplos deste nível. Agora, veja os comentários correspondentes no vídeo original. Cada player será limitado ao trecho que trata daquela música.</p>
      <div class="commentary-clips">
        ${level.examples.map((example, index) => analysisClipMarkup(level, example, index + 1)).join("")}
      </div>
    </section>`;
}

function alternativesMarkup(level) {
  if (!level.alternatives?.length) return "";
  return `
    <section class="alternatives-card">
      <details class="accordion">
        <summary><span>Quer explorar outros exemplos?</span><span aria-hidden="true">＋</span></summary>
        <div class="accordion-body">
          <p class="section-description">Exemplos opcionais, separados do percurso oficial. A identificação fica reservada durante a escuta.</p>
          ${level.alternatives.map((example, index) => exampleMarkup(level, example, index + 1, true)).join("")}
        </div>
      </details>
    </section>`;
}

function showLevel(number, scrollToTop = true) {
  const level = levels.find(item => item.number === number);
  if (!level) return;
  currentLevel = number;
  homeView.hidden = true;
  levelView.hidden = false;
  renderNav();

  levelContent.innerHTML = `
    <header class="level-header">
      <div class="level-symbol level-symbol-large" aria-hidden="true">${levelIcon(level.number)}</div>
      <div class="level-header-copy">
        <div class="level-kicker">NÍVEL ${String(level.number).padStart(2,"0")}</div>
        <div class="level-keyword">${escapeHTML(level.keyword || level.title)}</div>
        <p class="level-question">${escapeHTML(level.prompt)}</p>
        <h1 class="level-subtitle">${escapeHTML(level.title)}</h1>
      </div>
    </header>
    <div class="examples-list">${level.examples.map((example, index) => exampleMarkup(level, example, index + 1)).join("")}</div>
    ${contributionMarkup(level)}
    ${analysisVideoMarkup(level)}
    ${alternativesMarkup(level)}
    <div class="level-footer">
      <button class="nav-button" id="previous-level" type="button" ${number === 1 ? "disabled" : ""}>← Nível anterior</button>
      <button class="nav-button" id="next-level" type="button" ${number === 10 ? "disabled" : ""}>Próximo nível →</button>
    </div>`;

  bindLevelEvents(level);
  if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
}

function bindLevelEvents(level) {
  levelContent.querySelectorAll(".save-answer").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.id;
    const field = levelContent.querySelector(`[data-answer="${id}"]`);
    store[id] ||= {};
    store[id].answer = field.value;
    store[id].answerSavedAt = new Date().toISOString();
    saveStore();
    const status = document.getElementById(`status-${id}`);
    if (status) status.textContent = "✓ Impressão salva com sucesso neste navegador.";
    const unlocked = Boolean(field.value.trim());
    const reveal = levelContent.querySelector(`.reveal-observations[data-id="${id}"]`);
    const identity = levelContent.querySelector(`.reveal-identity[data-id="${id}"]`);
    if (reveal) reveal.disabled = !unlocked;
    if (identity) identity.disabled = !unlocked;
    const scrollY = window.scrollY;
    showLevel(level.number, false);
    window.scrollTo({ top: scrollY, behavior: "auto" });
  }));

  levelContent.querySelectorAll("audio").forEach(audio => {
    const audioId = audio.dataset.audioId;
    let previousTime = audio.currentTime || 0;
    if (audioId) {
      audio.addEventListener("loadedmetadata", () => {
        if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
          const message = audio.closest(".audio-shell")?.querySelector(".audio-missing");
          if (message) message.hidden = false;
          audio.hidden = true;
        }
      });
      audio.addEventListener("timeupdate", () => {
        const currentTime = audio.currentTime || 0;
        const delta = currentTime - previousTime;
        previousTime = currentTime;
        const playable = audio.readyState >= 2 && Number.isFinite(audio.duration) && audio.duration > 0;
        if (!audio.paused && !audio.seeking && playable && delta > 0 && delta <= 1.25) {
          store[audioId] ||= {};
          store[audioId].verifiedListeningSeconds = Math.min(60, Number(store[audioId].verifiedListeningSeconds || 0) + delta);
          saveStore();
          const listened = Number(store[audioId].verifiedListeningSeconds || 0);
          const progress = levelContent.querySelector(`[data-listening-progress="${audioId}"]`);
          if (progress) progress.textContent = `${Math.min(60, Math.floor(listened))} de 60 segundos de escuta concluídos.`;
          const answerSaved = Boolean(store[audioId]?.answer?.trim());
          const ready = answerSaved && listened >= 60;
          const identityButton = levelContent.querySelector(`.reveal-identity[data-id="${audioId}"]`);
          if (identityButton) identityButton.disabled = !ready;
          const lockNote = levelContent.querySelector(`[data-identity-lock="${audioId}"]`);
          if (lockNote && ready) lockNote.remove();
        }
      });
      audio.addEventListener("seeking", () => { previousTime = audio.currentTime || 0; });
      audio.addEventListener("error", () => {
        const shell = audio.closest(".audio-shell");
        const message = shell?.querySelector(".audio-missing");
        if (message) message.hidden = false;
        audio.hidden = true;
      });
    }
  });

  levelContent.querySelectorAll(".reveal-observations").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.id;
    store[id] ||= {};
    store[id].observationsOpen = !store[id].observationsOpen;
    saveStore();
    showLevel(level.number);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  levelContent.querySelectorAll(".save-reflection").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.id;
    const field = levelContent.querySelector(`[data-reflection="${id}"]`);
    store[id] ||= {};
    store[id].postRevealReflection = field?.value || "";
    saveStore();
    button.textContent = "✓ Segunda reflexão salva";
    button.classList.add("is-saved");
    const status = levelContent.querySelector(`#reflection-status-${id}`);
    if (status) status.textContent = "✓ Segunda reflexão salva com sucesso neste navegador.";
  }));

  levelContent.querySelectorAll(".reveal-identity").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.id;
    store[id] ||= {};
    store[id].revealed = !store[id].revealed;
    saveStore();
    showLevel(level.number);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  levelContent.querySelectorAll(".save-comparison").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.id;
    store[id] ||= {};
    store[id].comparison = levelContent.querySelector(`[data-comparison="${id}"]`)?.value || "";
    saveStore();
    button.textContent = "Comparação salva";
  }));

  document.querySelector("#save-contribution")?.addEventListener("click", () => {
    const contribution = {
      title: document.querySelector("#contrib-title").value.trim(),
      artist: document.querySelector("#contrib-artist").value.trim(),
      link: document.querySelector("#contrib-link").value.trim(),
      note: document.querySelector("#contrib-note").value.trim(),
      filename: document.querySelector("#contrib-file").files?.[0]?.name || "",
      level: level.number,
      createdAt: new Date().toISOString()
    };
    store.contributions ||= [];
    store.contributions.push(contribution);
    saveStore();
    const button = document.querySelector("#save-contribution");
    button.textContent = "Contribuição registrada neste dispositivo";
  });

  document.querySelector("#previous-level")?.addEventListener("click", () => showLevel(level.number - 1));
  document.querySelector("#next-level")?.addEventListener("click", () => showLevel(level.number + 1));
}

document.querySelector("#home-link").addEventListener("click", event => { event.preventDefault(); showHome(); });
document.querySelector("#start-button").addEventListener("click", () => showLevel(1));
themeToggle.addEventListener("click", () => {
  const light = document.documentElement.dataset.theme !== "light";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  localStorage.setItem("dez-camadas-theme", light ? "light" : "dark");
});
document.documentElement.dataset.theme = localStorage.getItem("dez-camadas-theme") || "dark";

renderNav();
