/* OpenPass CV application controller. Open-source, offline-first Europass-compatible CV studio. */
(function () {
  'use strict';

  FolioI18n.register({
    en: { skipContent: 'Skip to content', copySuffix: ' (Copy)', pdfReady: 'PDF downloaded successfully.', pdfFailed: 'PDF export failed.', previewError: 'The preview could not be rendered.' },
    es: { skipContent: 'Saltar al contenido', copySuffix: ' (Copia)', pdfReady: 'PDF descargado correctamente.', pdfFailed: 'No se pudo exportar el PDF.', previewError: 'No se pudo generar la vista previa.' },
    pt: { skipContent: 'Saltar para o conteúdo', copySuffix: ' (Cópia)', pdfReady: 'PDF descarregado com sucesso.', pdfFailed: 'Não foi possível exportar o PDF.', previewError: 'Não foi possível gerar a pré-visualização.' }
  });

  const app = document.getElementById('app');
  const languageSelect = document.getElementById('ui-language');
  const importInput = document.getElementById('import-file');
  const importReplaceInput = document.getElementById('import-replace-file');
  const masterPhotoInput = document.getElementById('master-photo-file');
  const modalRoot = document.getElementById('modal-root');
  const toastRegion = document.getElementById('toast-region');

  let language = safeStoredLanguage();
  let records = [];
  let currentRecord = null;
  let editorController = null;
  let activeTab = 'edit';
  let previewVisible = true;
  let previewZoom = 'fit';
  let previewRenderId = 0;
  let saveTimer = null;
  let previewTimer = null;
  let resizeObserver = null;
  let keepPhotoOnImport = false;
  let savedMasterPhoto = null;
  let settingsLoaded = false;

  async function loadStudioSettings() {
    if (settingsLoaded || !FolioStore.getSetting) return;
    settingsLoaded = true;
    try {
      const keep = await FolioStore.getSetting('keepPhotoOnImport');
      const photo = await FolioStore.getSetting('masterPhoto');
      keepPhotoOnImport = Boolean(keep);
      if (typeof photo === 'string' && safeImageSource(photo)) savedMasterPhoto = photo;
    } catch (_) { /* ignore */ }
  }

  async function persistKeepPhoto(enabled) {
    keepPhotoOnImport = Boolean(enabled);
    if (FolioStore.setSetting) await FolioStore.setSetting('keepPhotoOnImport', keepPhotoOnImport);
  }

  async function persistMasterPhoto(dataUrl) {
    savedMasterPhoto = dataUrl && safeImageSource(dataUrl) ? dataUrl : null;
    if (FolioStore.setSetting) await FolioStore.setSetting('masterPhoto', savedMasterPhoto);
  }

  function safeStoredLanguage() {
    let value = '';
    try { value = localStorage.getItem('foliocv.language') || ''; } catch (_) { /* no-op */ }
    if (['en', 'es', 'pt'].includes(value)) return value;
    const browser = (navigator.language || 'en').slice(0, 2);
    return ['es', 'pt'].includes(browser) ? browser : 'en';
  }
  function t(key) { return FolioI18n.ui(language, key); }
  function esc(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
  }
  function safeImageSource(value) {
    const source = value && typeof value === 'object' ? String(value.dataUrl || value.data || value.src || '') : String(value || '');
    return /^data:image\/(?:png|jpe?g|webp);base64,[a-z\d+/=\s]+$/i.test(source) ? source : '';
  }
  function icon(name) {
    const paths = {
      plus: '<path d="M12 5v14M5 12h14"/>',
      upload: '<path d="M12 16V3m0 0L7 8m5-5 5 5M4 15v5h16v-5"/>',
      download: '<path d="M12 3v13m0 0 5-5m-5 5-5-5M4 17v4h16v-4"/>',
      edit: '<path d="m4 16-1 5 5-1L20 8l-4-4L4 16zm10-10 4 4"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6"/>',
      back: '<path d="m10 5-7 7 7 7M3 12h18"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z"/>',
      json: '<path d="M8 3H5v18h3m8-18h3v18h-3M9 9l-2 3 2 3m6-6 2 3-2 3"/>',
      file: '<path d="M6 2h8l4 4v16H6zM14 2v5h5M9 12h6M9 16h6"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      close: '<path d="M18 6 6 18M6 6l12 12"/>'
    };
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.file}</svg>`;
  }
  function toast(message, type = 'success', duration = 3500) {
    const element = document.createElement('div');
    element.className = `toast ${type === 'error' ? 'error' : ''}`;
    element.textContent = message;
    toastRegion.appendChild(element);
    setTimeout(() => element.remove(), duration);
  }
  function formatLibraryDate(value) {
    try { return new Intl.DateTimeFormat(FolioI18n.locale(language), { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value)); }
    catch (_) { return ''; }
  }
  function applyLanguage(nextLanguage, options = {}) {
    language = FolioI18n.language(nextLanguage);
    try { localStorage.setItem('foliocv.language', language); } catch (_) { /* no-op */ }
    document.documentElement.lang = language;
    languageSelect.value = language;
    document.getElementById('brand-tagline').textContent = t('tagline');
    const privacy = document.getElementById('privacy-pill');
    privacy.innerHTML = '<span aria-hidden="true">●</span> ' + esc(t('offlineReady'));
    document.getElementById('language-label').textContent = t('language');
    document.getElementById('skip-link').textContent = t('skipContent');
    document.getElementById('brand-link').setAttribute('aria-label', `OpenPass CV — ${t('library')}`);
    const ossNotice = document.getElementById('oss-notice');
    if (ossNotice) ossNotice.textContent = t('ossNotice');
    const ossPrivate = document.getElementById('oss-private-badge');
    if (ossPrivate) ossPrivate.textContent = t('ossPrivate');
    if (options.persistCurrent && currentRecord) {
      currentRecord.cv.profile.language = language;
      queueSave();
    }
  }

  async function refreshRecords() { records = await FolioStore.list(); }

  function paletteFor(color) {
    return ({
      'dark-blue': { bg: '#004B80', fg: '#ffffff', accent: '#004B80' },
      'light-blue': { bg: '#DCECF6', fg: '#1e293b', accent: '#4D9ACB' },
      'dark-green': { bg: '#3B9E80', fg: '#ffffff', accent: '#0D5942' },
      'light-green': { bg: '#CFF0E6', fg: '#1e293b', accent: '#3B9E80' },
      'dark-purple': { bg: '#5F3772', fg: '#ffffff', accent: '#6C3088' },
      'light-purple': { bg: '#E9DAF0', fg: '#1e293b', accent: '#6C3088' }
    })[color] || { bg: '#f1f5f9', fg: '#1e293b', accent: '#64748b' };
  }

  function templateLabel(tpl) {
    return ({ classic: t('formal'), sidebar: t('semiFormal'), modern: t('template3'), timeline: t('template4') })[tpl] || t('formal');
  }

  function libraryCard(record) {
    const cv = record.cv;
    const pal = paletteFor(cv.template.color);
    const tpl = cv.template.templateName || 'classic';
    const personal = cv.profile.personalInformation || {};
    const personName = [personal.firstName, personal.lastName].filter(Boolean).join(' ') || record.name;
    const role = personal.personalMottoLine || '';
    return `<article class="cv-card" data-id="${esc(record.id)}">
      <button class="cv-card-preview btn-ghost" data-action="open" aria-label="${esc(t('open') + ': ' + record.name)}">
        <span class="cv-card-tpl-badge">${esc(templateLabel(tpl))}</span>
        <span class="mini-page tpl-${esc(tpl)}" style="--mini-bg:${pal.bg};--mini-fg:${pal.fg};--mini-accent:${pal.accent}">
          <span class="mini-head"><span class="mini-person">${esc(personName)}</span>${role ? `<span class="mini-role">${esc(role)}</span>` : ''}</span>
          <i class="accent"></i><i></i><i></i><i></i><i class="accent"></i><i></i><i></i>
        </span>
      </button>
      <div class="cv-card-body"><h2 class="cv-card-title" title="${esc(record.name)}">${esc(record.name)}</h2><p class="cv-card-meta">${esc(t('lastEdited'))} · ${esc(formatLibraryDate(record.updatedAt))}</p></div>
      <div class="cv-card-actions">
        <button class="btn btn-small btn-primary btn-open" data-action="open">${icon('edit')}${esc(t('open'))}</button>
        <button class="btn btn-small btn-ghost btn-icon" data-action="duplicate" title="${esc(t('duplicate'))}" aria-label="${esc(t('duplicate'))}">${icon('copy')}</button>
        <button class="btn btn-small btn-ghost btn-icon" data-action="export" title="${esc(t('exportJson'))}" aria-label="${esc(t('exportJson'))}">${icon('json')}</button>
        <button class="btn btn-small btn-ghost btn-icon" data-action="delete" title="${esc(t('delete'))}" aria-label="${esc(t('delete'))}">${icon('trash')}</button>
      </div>
    </article>`;
  }

  async function renderLibrary() {
    await loadStudioSettings();
    currentRecord = null;
    editorController = null;
    if (resizeObserver) resizeObserver.disconnect();
    document.title = `OpenPass CV — ${t('library')}`;
    await refreshRecords();
    const query = app.dataset.query || '';
    const filtered = records.filter(record => record.name.toLowerCase().includes(query.toLowerCase()));
    const quickTemplates = [
      ['classic', t('formal'), 'cv-formal'],
      ['sidebar', t('semiFormal'), 'cv-semi-formal'],
      ['modern', t('template3'), 'cv-3'],
      ['timeline', t('template4'), 'cv-4']
    ];
    app.innerHTML = `<div class="page-container">
      <section class="studio-hero">
        <div>
          <span class="studio-hero__eyebrow">MIT Open Source · Europass-Compatible</span>
          <h1>${esc(t('heroTitle'))}</h1>
          <p class="studio-hero__desc">${esc(t('heroDesc'))}</p>
          <div class="button-row">
            <button class="btn btn-hero-primary" id="create-button">${icon('plus')}${esc(t('newCv'))}</button>
            <button class="btn btn-hero-secondary" id="sample-hero-button">${icon('file')}${esc(t('loadSample'))}</button>
            <button class="btn btn-hero-secondary" id="import-button">${icon('upload')}${esc(t('importJson'))}</button>
            <button class="btn btn-hero-secondary" id="download-format-btn">${icon('json')}${esc(t('downloadJsonFormat'))}</button>
            <button class="btn btn-hero-secondary" id="json-studio-btn">${esc(t('jsonStudio'))}</button>
          </div>
        </div>
        <div class="studio-hero__templates">
          ${quickTemplates.map(([id, label, code]) => `<button type="button" class="quick-tpl-card" data-quick-template="${id}"><span class="quick-tpl-mini ${id}"></span><span><strong>${esc(t('startWith'))} ${esc(label)}</strong><span>${code} · A4</span></span></button>`).join('')}
        </div>
      </section>
      <div class="library-toolbar">
        <label class="search-field">${icon('search')}<span class="sr-only">${esc(t('search'))}</span><input id="library-search" type="search" placeholder="${esc(t('search'))}" value="${esc(query)}"></label>
        <span class="library-count">${records.length} CV${records.length === 1 ? '' : 's'}</span>
      </div>
      ${records.length === 0 ? `<section class="empty-state"><div class="empty-state-inner"><div class="empty-state-mark">${icon('file')}</div><h2>${esc(t('emptyLibrary'))}</h2><p>${esc(t('emptyLibraryText'))}</p><div class="button-row"><button class="btn btn-primary" id="empty-create">${icon('plus')}${esc(t('createCv'))}</button></div></div></section>` : filtered.length === 0 ? `<section class="empty-state"><div class="empty-state-inner"><h2>${esc(t('noCvs'))}</h2></div></section>` : `<section class="cv-grid">${filtered.map(libraryCard).join('')}</section>`}
      <footer class="studio-footer">
        <span>OpenPass CV · MIT License · 100% Client-Side</span>
        <div class="studio-footer-links">
          <a href="https://github.com/AugustoAscencio/OpenPass-CV" target="_blank" rel="noopener noreferrer">OpenPass CV GitHub</a>
          <a href="https://github.com/AugustoAscencio/Skill-Cloner-webs-" target="_blank" rel="noopener noreferrer">MirrorCraft Web-Cloner Skill</a>
        </div>
      </footer>
    </div>`;
    document.getElementById('create-button')?.addEventListener('click', () => createNewCv('classic'));
    document.getElementById('empty-create')?.addEventListener('click', () => createNewCv('classic'));
    document.getElementById('sample-hero-button')?.addEventListener('click', loadSampleCv);
    document.getElementById('import-button')?.addEventListener('click', () => importInput.click());
    document.getElementById('download-format-btn')?.addEventListener('click', downloadJsonFormat);
    document.getElementById('json-studio-btn')?.addEventListener('click', openJsonStudioModal);
    app.querySelectorAll('[data-quick-template]').forEach(btn => btn.addEventListener('click', () => createNewCv(btn.dataset.quickTemplate)));
    document.getElementById('library-search')?.addEventListener('input', event => { app.dataset.query = event.target.value; renderLibrary(); document.getElementById('library-search')?.focus(); });
    app.querySelectorAll('.cv-card').forEach(card => card.addEventListener('click', event => {
      const action = event.target.closest('[data-action]')?.dataset.action;
      if (!action) return;
      const id = card.dataset.id;
      if (action === 'open') location.hash = `/editor/${id}`;
      if (action === 'duplicate') duplicateCv(id);
      if (action === 'delete') deleteCv(id);
      if (action === 'export') exportCv(id);
    }));
  }

  async function createNewCv(templateName = 'classic') {
    const cv = FolioModel.createEmpty();
    cv.profile.language = language;
    cv.template.templateName = templateName;
    const record = await FolioStore.put(FolioModel.createLibraryRecord(cv, t('untitled')));
    location.hash = `/editor/${record.id}`;
  }
  async function loadSampleCv() {
    const cv = FolioModel.createSample();
    cv.profile.language = language;
    if (language !== 'en' && cv.template.closingStatement) cv.template.closingStatement.statement = FolioI18n.t(language, 'defaultStatement');
    const record = await FolioStore.put(FolioModel.createLibraryRecord(cv, t('sampleName')));
    location.hash = `/editor/${record.id}`;
  }
  async function duplicateCv(id) {
    const source = await FolioStore.get(id);
    if (!source) return;
    const cv = FolioModel.normalize(FolioModel.clone(source.cv));
    cv.id = FolioModel.uid();
    const record = FolioModel.createLibraryRecord(cv, `${source.name}${t('copySuffix')}`.slice(0, 99));
    await FolioStore.put(record);
    await renderLibrary();
    toast(t('duplicate') + ' ✓');
  }
  async function deleteCv(id) {
    if (!window.confirm(t('confirmDelete'))) return;
    await FolioStore.remove(id);
    await renderLibrary();
  }
  function downloadJsonFormat() {
    const template = FolioModel.createJsonFormatTemplate(language);
    downloadBlob(new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' }), `openpass-cv-format-${language}.json`);
    toast(t('jsonFormatDownloaded'));
  }
  async function exportCv(id, options = {}) {
    const record = id ? await FolioStore.get(id) : currentRecord;
    if (!record) return;
    const cvData = options.stripImages ? FolioModel.stripImages(record.cv) : record.cv;
    const payload = { format: 'OpenPassCV', compatibleWith: ['FolioCV', 'Europass'], version: 2, name: record.name, exportedAt: new Date().toISOString(), cv: cvData };
    const suffix = options.stripImages ? '-ai-clean' : '';
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), FolioPDF.safeFilename(record.name) + suffix + '.json');
  }
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = filename;
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function applyPhotoRetention(cv, fallbackPhoto) {
    if (!keepPhotoOnImport) return cv;
    const photoToKeep = safeImageSource(fallbackPhoto) || safeImageSource(savedMasterPhoto);
    if (photoToKeep) {
      cv.profilePicture = photoToKeep;
      cv.profile.profilePicture = photoToKeep;
    }
    return cv;
  }

  function closeModal() {
    modalRoot.replaceChildren();
  }

  function openJsonStudioModal() {
    const activePhoto = safeImageSource(savedMasterPhoto) || safeImageSource(currentRecord?.cv?.profilePicture);
    const hasCurrentCvPhoto = Boolean(currentRecord && safeImageSource(currentRecord.cv.profilePicture));
    modalRoot.innerHTML = `<div class="modal-backdrop" id="json-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="json-modal-title">
      <div class="modal">
        <div class="modal-header">
          <h2 id="json-modal-title">${esc(t('jsonStudioTitle'))}</h2>
          <button type="button" class="btn btn-small btn-ghost btn-icon" id="close-json-modal" aria-label="${esc(t('close'))}">${icon('close')}</button>
        </div>
        <p class="modal-desc">${esc(t('jsonStudioDesc'))}</p>
        <section class="modal-section">
          <h3>${esc(t('jsonFormatTitle'))}</h3>
          <p class="form-hint">${esc(t('jsonFormatHint'))}</p>
          <div class="button-row">
            <button type="button" class="btn btn-small btn-primary" id="modal-download-format">${icon('download')}${esc(t('downloadJsonFormat'))}</button>
            ${currentRecord ? `<button type="button" class="btn btn-small btn-secondary" id="modal-export-clean">${icon('json')}${esc(t('exportJsonNoImages'))}</button>
            <button type="button" class="btn btn-small btn-secondary" id="modal-export-full">${icon('json')}${esc(t('exportJsonWithImages'))}</button>` : ''}
          </div>
        </section>
        <section class="modal-section">
          <h3>${esc(t('photoRetentionTitle'))}</h3>
          <div class="master-photo-row">
            <div class="master-photo-thumb">${activePhoto ? `<img src="${esc(activePhoto)}" alt="${esc(t('savedMasterPhoto'))}">` : '<span aria-hidden="true">◎</span>'}</div>
            <div>
              <strong>${esc(t('savedMasterPhoto'))}</strong>
              <p class="form-hint">${esc(activePhoto ? 'PNG / JPEG / WebP' : t('noSavedPhoto'))}</p>
              <div class="button-row">
                <button type="button" class="btn btn-small btn-secondary" id="modal-upload-photo">${esc(t('uploadMasterPhoto'))}</button>
                ${hasCurrentCvPhoto ? `<button type="button" class="btn btn-small btn-secondary" id="modal-use-current-photo">${esc(t('useCurrentPhoto'))}</button>` : ''}
                ${savedMasterPhoto ? `<button type="button" class="btn btn-small btn-ghost" id="modal-clear-photo">${esc(t('clearMasterPhoto'))}</button>` : ''}
              </div>
            </div>
          </div>
          <label class="checkbox-field"><input type="checkbox" id="modal-keep-photo" ${keepPhotoOnImport ? 'checked' : ''}><span>${esc(t('keepPhotoLabel'))}</span></label>
          <p class="form-hint" style="margin-top:6px">${esc(t('keepPhotoHint'))}</p>
          <div class="button-row" style="margin-top:12px">
            <button type="button" class="btn btn-small btn-secondary" id="modal-import-batch">${icon('upload')}${esc(t('importBatchJson'))}</button>
            ${currentRecord ? `<button type="button" class="btn btn-small btn-primary" id="modal-import-replace">${icon('upload')}${esc(t('importIntoCurrent'))}</button>` : ''}
          </div>
        </section>
        <div class="modal-footer">
          <button type="button" class="btn btn-small btn-ghost" id="modal-done-btn">${esc(t('close'))}</button>
        </div>
      </div>
    </div>`;

    document.getElementById('close-json-modal').addEventListener('click', closeModal);
    document.getElementById('modal-done-btn').addEventListener('click', closeModal);
    document.getElementById('json-modal-backdrop').addEventListener('click', e => { if (e.target.id === 'json-modal-backdrop') closeModal(); });
    document.getElementById('modal-download-format').addEventListener('click', downloadJsonFormat);
    document.getElementById('modal-export-clean')?.addEventListener('click', () => exportCv(null, { stripImages: true }));
    document.getElementById('modal-export-full')?.addEventListener('click', () => exportCv(null, { stripImages: false }));
    document.getElementById('modal-upload-photo').addEventListener('click', () => masterPhotoInput.click());
    document.getElementById('modal-use-current-photo')?.addEventListener('click', async () => {
      const pic = safeImageSource(currentRecord?.cv?.profilePicture);
      if (!pic) return;
      await persistMasterPhoto(pic);
      toast(t('masterPhotoSaved'));
      openJsonStudioModal();
    });
    document.getElementById('modal-clear-photo')?.addEventListener('click', async () => {
      await persistMasterPhoto(null);
      openJsonStudioModal();
    });
    document.getElementById('modal-keep-photo').addEventListener('change', async e => {
      await persistKeepPhoto(e.target.checked);
      if (e.target.checked && !savedMasterPhoto && currentRecord?.cv?.profilePicture) {
        await persistMasterPhoto(currentRecord.cv.profilePicture);
        openJsonStudioModal();
      }
    });
    document.getElementById('modal-import-batch').addEventListener('click', () => { closeModal(); importInput.click(); });
    document.getElementById('modal-import-replace')?.addEventListener('click', () => { closeModal(); importReplaceInput.click(); });
  }

  async function openEditor(id) {
    await loadStudioSettings();
    const record = await FolioStore.get(id);
    if (!record) { location.hash = '/library'; return; }
    currentRecord = record;
    currentRecord.cv = FolioModel.normalize(currentRecord.cv);
    activeTab = 'edit';
    previewVisible = true;
    applyLanguage(currentRecord.cv.profile.language || language);
    renderEditor();
  }

  function editorTopbar() {
    return `<div class="editor-topbar">
      <button class="btn btn-small btn-ghost" id="back-library" title="${esc(t('backToLibrary'))}">${icon('back')}<span class="topbar-back-label">${esc(t('library'))}</span></button>
      <input class="document-name" id="document-name" maxlength="99" value="${esc(currentRecord.name)}" aria-label="${esc(t('cvName'))}">
      <span class="save-status" id="save-status">${esc(t('saved'))}</span>
      <div class="editor-tabs" role="tablist"><button class="editor-tab ${activeTab === 'edit' ? 'active' : ''}" data-tab="edit" role="tab">${esc(t('edit'))}</button><button class="editor-tab ${activeTab === 'design' ? 'active' : ''}" data-tab="design" role="tab">${esc(t('design'))}</button></div>
      <div class="editor-topbar-actions">
        <button class="btn btn-small btn-ghost" id="toggle-preview">${icon('eye')}${esc(t(previewVisible ? 'hidePreview' : 'showPreview'))}</button>
        <button class="btn btn-small btn-secondary" id="json-studio-btn">${icon('json')}${esc(t('jsonStudio'))}</button>
        <button class="btn btn-small btn-secondary" id="export-json">${icon('json')}${esc(t('exportJson'))}</button>
        <button class="btn btn-small btn-secondary" id="print-pdf">${icon('print')}${esc(t('printPdf'))}</button>
        <button class="btn btn-small btn-primary" id="download-pdf">${icon('download')}${esc(t('downloadPdf'))}</button>
      </div>
    </div>`;
  }

  function renderEditor() {
    if (!currentRecord) return;
    if (resizeObserver) resizeObserver.disconnect();
    document.title = `${currentRecord.name || t('untitled')} — OpenPass CV`;
    app.innerHTML = `<div class="editor-page">${editorTopbar()}<div class="editor-workspace ${previewVisible ? '' : 'preview-hidden'}" id="workspace"><div class="editor-main" id="editor-main"></div><aside class="preview-panel" aria-label="${esc(t('preview'))}"><div class="preview-toolbar"><span>${esc(t('preview'))} · A4 · <span id="preview-page-count">1</span> ${esc(t('pagesCount'))}</span><div class="preview-zoom-group" role="group" aria-label="Preview zoom"><button type="button" class="preview-zoom-btn ${previewZoom === 'fit' ? 'active' : ''}" data-zoom="fit">${esc(t('zoomFit'))}</button><button type="button" class="preview-zoom-btn ${previewZoom === '0.75' ? 'active' : ''}" data-zoom="0.75">75%</button><button type="button" class="preview-zoom-btn ${previewZoom === '1' ? 'active' : ''}" data-zoom="1">100%</button></div><span>${esc(currentRecord.cv.profile.language.toUpperCase())}</span></div><div class="preview-canvas" id="preview-canvas"></div></aside></div></div>`;
    document.getElementById('back-library').addEventListener('click', async () => { await saveCurrent(); location.hash = '/library'; });
    document.getElementById('document-name').addEventListener('input', event => {
      currentRecord.name = event.target.value;
      document.title = `${currentRecord.name || t('untitled')} — OpenPass CV`;
      queueSave();
    });
    document.getElementById('document-name').addEventListener('blur', event => { if (!event.target.value.trim()) { currentRecord.name = t('untitled'); event.target.value = currentRecord.name; queueSave(); } });
    app.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => { activeTab = button.dataset.tab; renderEditor(); }));
    app.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
      previewZoom = button.dataset.zoom;
      app.querySelectorAll('[data-zoom]').forEach(b => b.classList.toggle('active', b.dataset.zoom === previewZoom));
      fitPreview();
    }));
    document.getElementById('toggle-preview').addEventListener('click', () => { previewVisible = !previewVisible; renderEditor(); });
    document.getElementById('json-studio-btn').addEventListener('click', openJsonStudioModal);
    document.getElementById('export-json').addEventListener('click', () => exportCv());
    document.getElementById('print-pdf').addEventListener('click', () => FolioPDF.printPdf(currentRecord.cv, language, currentRecord.name));
    document.getElementById('download-pdf').addEventListener('click', downloadCurrentPdf);
    if (activeTab === 'design') renderDesign(); else mountEditor();
    schedulePreview(0);
    resizeObserver = new ResizeObserver(fitPreview);
    resizeObserver.observe(document.getElementById('preview-canvas'));
  }

  function mountEditor() {
    const container = document.getElementById('editor-main');
    editorController = FolioEditor.create(container, {
      cv: currentRecord.cv,
      language,
      onChange: (cv, detail = {}) => {
        currentRecord.cv = cv;
        const languageChanged = cv.profile.language !== language;
        if (languageChanged) applyLanguage(cv.profile.language);
        queueSave();
        if (languageChanged) renderEditor();
        else schedulePreview(detail.structural ? 0 : 140);
      }
    });
  }

  function renderDesign() {
    const container = document.getElementById('editor-main');
    const cv = currentRecord.cv;
    const template = cv.template;
    const signature = safeImageSource(template.closingStatement?.signature);
    const colours = [
      ['none', '#e5e8ea', 'defaultColour'], ['dark-blue', '#004B80', 'blue'], ['light-blue', '#DCECF6', 'lightBlue'],
      ['dark-green', '#3B9E80', 'green'], ['light-green', '#CFF0E6', 'lightGreen'], ['dark-purple', '#5F3772', 'purple'], ['light-purple', '#E9DAF0', 'lightPurple']
    ];
    const templates = [['classic', 'formal', ''], ['sidebar', 'semiFormal', 'sidebar'], ['modern', 'template3', 'modern'], ['timeline', 'template4', 'timeline']];
    container.innerHTML = `<div class="design-panel"><h1>${esc(t('design'))}</h1><p class="design-intro">${esc(t('options'))}</p>
      <section class="design-group"><h2>${esc(t('language'))}</h2><div class="segmented-control" id="cv-language">${['en','es','pt'].map(lang => `<button data-language="${lang}" class="${language === lang ? 'active' : ''}">${esc(t(lang === 'en' ? 'english' : lang === 'es' ? 'spanish' : 'portuguese'))}</button>`).join('')}</div></section>
      <section class="design-group"><h2>${esc(t('template'))}</h2><div class="template-grid">${templates.map(([id,label,style]) => `<button class="template-option ${template.templateName === id ? 'active' : ''}" data-template="${id}"><span class="template-thumb ${style}"><span class="template-lines"></span></span><strong>${esc(t(label))}</strong><small>${id === 'classic' ? 'cv-formal' : id === 'sidebar' ? 'cv-semi-formal' : id === 'modern' ? 'cv-3' : 'cv-4'}</small></button>`).join('')}</div></section>
      <section class="design-group"><h2>${esc(t('colour'))}</h2><div class="colour-swatches">${colours.map(([id,hex,label]) => `<button class="colour-swatch ${id === 'none' ? 'default' : ''} ${template.color === id ? 'active' : ''}" data-colour="${id}" style="--swatch:${hex}" title="${esc(t(label))}" aria-label="${esc(t(label))}"></button>`).join('')}</div></section>
      <section class="design-group"><h2>${esc(t('textSize'))}</h2><div class="segmented-control" id="font-size">${['small','medium','large'].map(size => `<button data-size="${size}" class="${template.fontSize === size ? 'active' : ''}">${esc(t(size))}</button>`).join('')}</div></section>
      <section class="design-group design-form"><h2>${esc(t('logoDisplay'))}</h2><div class="radio-row">${[['all','everyPage'],['first','firstPage'],['none','no']].map(([value,label]) => `<label class="radio-field"><input type="radio" name="display-logo" value="${value}" ${template.displayLogo === value ? 'checked' : ''}>${esc(t(label))}</label>`).join('')}</div></section>
      <section class="design-group design-form"><h2>${esc(t('pageNumbers'))}</h2><div class="radio-row"><label class="radio-field"><input type="radio" name="page-numbers" value="true" ${template.displayPageNumber ? 'checked' : ''}>${esc(t('yes'))}</label><label class="radio-field"><input type="radio" name="page-numbers" value="false" ${!template.displayPageNumber ? 'checked' : ''}>${esc(t('no'))}</label></div></section>
      <section class="design-group design-form"><label class="checkbox-field"><input type="checkbox" id="has-closing" ${template.closingStatement ? 'checked' : ''}>${esc(t('closingStatement'))}</label><div id="closing-fields" ${template.closingStatement ? '' : 'hidden'} style="margin-top:18px"><div class="form-grid"><div class="form-field full"><label for="closing-statement">${esc(t('statement'))}</label><textarea id="closing-statement" maxlength="500">${esc(template.closingStatement?.statement || '')}</textarea></div><div class="form-field"><label for="closing-place">${esc(t('place'))}</label><input id="closing-place" maxlength="99" value="${esc(template.closingStatement?.place || '')}"></div><div class="form-field"><label for="closing-date">${esc(t('date'))}</label><input id="closing-date" type="date" value="${esc(template.closingStatement?.date || '')}"></div><div class="form-field full"><label for="closing-signature">${esc(t('signature'))}</label><input id="closing-signature" type="file" accept="image/png,image/jpeg"><p class="form-hint">PNG / JPEG · max. 1 MiB</p>${signature ? `<img class="signature-preview" src="${esc(signature)}" alt="${esc(t('signature'))}"><button class="btn btn-small btn-ghost" id="remove-signature">${esc(t('removeSignature'))}</button>` : ''}</div></div></div></section>
    </div>`;
    container.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => changeCvLanguage(button.dataset.language)));
    container.querySelectorAll('[data-template]').forEach(button => button.addEventListener('click', () => updateTemplate('templateName', button.dataset.template, true)));
    container.querySelectorAll('[data-colour]').forEach(button => button.addEventListener('click', () => updateTemplate('color', button.dataset.colour, true)));
    container.querySelectorAll('[data-size]').forEach(button => button.addEventListener('click', () => updateTemplate('fontSize', button.dataset.size, true)));
    container.querySelectorAll('[name="display-logo"]').forEach(input => input.addEventListener('change', () => updateTemplate('displayLogo', input.value)));
    container.querySelectorAll('[name="page-numbers"]').forEach(input => input.addEventListener('change', () => updateTemplate('displayPageNumber', input.value === 'true')));
    document.getElementById('has-closing').addEventListener('change', event => {
      currentRecord.cv.template.closingStatement = event.target.checked ? { statement: FolioI18n.t(language, 'defaultStatement'), place: '', date: '', signature: null } : null;
      designChanged(true);
    });
    document.getElementById('closing-statement').addEventListener('input', event => updateClosing('statement', event.target.value));
    document.getElementById('closing-place').addEventListener('input', event => updateClosing('place', event.target.value));
    document.getElementById('closing-date').addEventListener('input', event => updateClosing('date', event.target.value));
    document.getElementById('closing-signature').addEventListener('change', readSignature);
    document.getElementById('remove-signature')?.addEventListener('click', () => { updateClosing('signature', null); designChanged(true); });
  }

  function updateTemplate(key, value, rerender) {
    currentRecord.cv.template[key] = value;
    designChanged(rerender);
  }
  function updateClosing(key, value) {
    if (!currentRecord.cv.template.closingStatement) currentRecord.cv.template.closingStatement = { statement: '', place: '', date: '', signature: null };
    currentRecord.cv.template.closingStatement[key] = value;
    designChanged(false);
  }
  function designChanged(rerender) {
    queueSave(); schedulePreview(0);
    if (rerender) renderDesign();
  }
  function changeCvLanguage(next) {
    applyLanguage(next, { persistCurrent: true });
    currentRecord.cv.profile.language = next;
    if (currentRecord.cv.template.closingStatement?.statement && Object.values({ en: FolioI18n.t('en','defaultStatement'), es: FolioI18n.t('es','defaultStatement'), pt: FolioI18n.t('pt','defaultStatement') }).includes(currentRecord.cv.template.closingStatement.statement)) {
      currentRecord.cv.template.closingStatement.statement = FolioI18n.t(next, 'defaultStatement');
    }
    renderEditor();
  }
  function readSignature(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (!/^image\/(png|jpeg)$/.test(file.type) || file.size > 1048576) { toast('PNG / JPEG · max. 1 MiB', 'error'); event.target.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => { updateClosing('signature', reader.result); designChanged(true); };
    reader.readAsDataURL(file);
  }

  function queueSave() {
    const status = document.getElementById('save-status');
    if (status) status.textContent = t('saving');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveCurrent, 550);
  }
  async function saveCurrent() {
    const record = currentRecord;
    if (!record) return;
    clearTimeout(saveTimer);
    try {
      const saved = await FolioStore.put(record);
      if (currentRecord && currentRecord.id === saved.id) {
        currentRecord.createdAt = saved.createdAt;
        currentRecord.updatedAt = saved.updatedAt;
      }
      const status = document.getElementById('save-status');
      if (status) status.textContent = t('saved');
    } catch (_) { toast(t('storageError'), 'error', 6000); }
  }
  function schedulePreview(delay = 100) {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(renderPreview, delay);
  }
  async function renderPreview() {
    if (!currentRecord || !previewVisible) return;
    const container = document.getElementById('preview-canvas');
    if (!container) return;
    const id = ++previewRenderId;
    const snapshot = FolioModel.clone(currentRecord.cv);
    const rendered = document.createElement('div');
    try {
      const pages = await FolioCVRenderer.render(snapshot, rendered, language);
      if (id !== previewRenderId || container !== document.getElementById('preview-canvas')) return;
      container.replaceChildren(...rendered.childNodes);
      const countEl = document.getElementById('preview-page-count');
      if (countEl) countEl.textContent = String(pages.length);
      fitPreview();
    } catch (error) {
      console.error(error);
      if (id === previewRenderId) toast(t('previewError'), 'error', 6000);
    }
  }
  function fitPreview() {
    const container = document.getElementById('preview-canvas');
    if (!container) return;
    const pages = container.querySelectorAll('.cv-page');
    if (!pages.length) return;
    const available = Math.max(280, container.clientWidth - (window.innerWidth < 680 ? 8 : 36));
    const fitScale = Math.min(1, available / pages[0].offsetWidth);
    const scale = previewZoom === 'fit' ? fitScale : Math.min(Number(previewZoom) || fitScale, 1.15);
    pages.forEach(page => {
      let wrapper = page.parentElement;
      if (!wrapper || !wrapper.classList.contains('cv-preview-page')) {
        wrapper = document.createElement('div');
        wrapper.className = 'cv-preview-page';
        page.before(wrapper);
        wrapper.appendChild(page);
      }
      wrapper.style.width = `${Math.round(page.offsetWidth * scale)}px`;
      wrapper.style.height = `${Math.round(page.offsetHeight * scale)}px`;
      page.style.transform = `scale(${scale})`;
      page.style.transformOrigin = 'top left';
      page.style.position = 'absolute';
      page.style.inset = '0 auto auto 0';
      page.style.margin = '0';
    });
  }
  async function downloadCurrentPdf() {
    const button = document.getElementById('download-pdf');
    button.disabled = true;
    const original = button.innerHTML;
    try {
      await saveCurrent();
      await FolioPDF.downloadPdf(currentRecord.cv, language, currentRecord.name, (page, total) => { button.innerHTML = `<span class="loading-indicator"></span> ${page}/${total}`; });
      toast(t('pdfReady'));
    } catch (error) { console.error(error); toast(error.message || t('pdfFailed'), 'error', 6000); }
    finally { button.disabled = false; button.innerHTML = original; }
  }

  languageSelect.addEventListener('change', async () => {
    applyLanguage(languageSelect.value, { persistCurrent: Boolean(currentRecord) });
    if (currentRecord) {
      currentRecord.cv.profile.language = language;
      renderEditor();
    } else await renderLibrary();
  });

  masterPhotoInput.addEventListener('change', () => {
    const file = masterPhotoInput.files[0];
    masterPhotoInput.value = '';
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 2097152) {
      toast('PNG / JPEG / WebP · max. 2 MiB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      await persistMasterPhoto(reader.result);
      await persistKeepPhoto(true);
      toast(t('masterPhotoSaved'));
      openJsonStudioModal();
    };
    reader.readAsDataURL(file);
  });

  importInput.addEventListener('change', async () => {
    await loadStudioSettings();
    const files = Array.from(importInput.files || []);
    importInput.value = '';
    if (!files.length) return;
    const created = [];
    for (const file of files) {
      try {
        const payload = JSON.parse(await file.text());
        const source = payload.cv || payload;
        if (!source.profile || !source.template) throw new Error('Invalid document');
        const cv = FolioModel.normalize(source);
        cv.id = FolioModel.uid();
        cv.profile.language = FolioI18n.language(cv.profile.language || language);
        applyPhotoRetention(cv, currentRecord?.cv?.profilePicture);
        const personal = cv.profile.personalInformation || {};
        const derivedName = [personal.firstName, personal.lastName].filter(Boolean).join(' ');
        const record = await FolioStore.put(FolioModel.createLibraryRecord(cv, payload.name || derivedName || file.name.replace(/\.json$/i, '')));
        created.push(record);
      } catch (_) {
        toast(t('importError'), 'error', 6000);
        return;
      }
    }
    if (created.length === 1) {
      closeModal();
      toast(t('importSuccess'));
      location.hash = `/editor/${created[0].id}`;
    } else if (created.length > 1) {
      closeModal();
      toast(`${created.length} ${t('batchImported')}`);
      await renderLibrary();
    }
  });

  importReplaceInput.addEventListener('change', async () => {
    await loadStudioSettings();
    const file = importReplaceInput.files[0];
    importReplaceInput.value = '';
    if (!file || !currentRecord) return;
    try {
      const payload = JSON.parse(await file.text());
      const source = payload.cv || payload;
      if (!source.profile || !source.template) throw new Error('Invalid document');
      const prevPhoto = currentRecord.cv.profilePicture;
      const prevSig = currentRecord.cv.template?.closingStatement?.signature;
      const cv = FolioModel.normalize(source);
      cv.id = currentRecord.cv.id;
      cv.profile.language = FolioI18n.language(cv.profile.language || language);
      applyPhotoRetention(cv, prevPhoto);
      if (keepPhotoOnImport && prevSig && cv.template?.closingStatement && !cv.template.closingStatement.signature) {
        cv.template.closingStatement.signature = prevSig;
      }
      currentRecord.cv = cv;
      if (payload.name) currentRecord.name = String(payload.name).slice(0, 99);
      await saveCurrent();
      closeModal();
      toast(t('importSuccess'));
      renderEditor();
    } catch (_) {
      toast(t('importError'), 'error', 6000);
    }
  });

  window.addEventListener('openpass:keep-photo-changed', async event => {
    const { keep, photo } = event.detail || {};
    await persistKeepPhoto(Boolean(keep));
    if (keep && photo) await persistMasterPhoto(photo);
  });
  window.addEventListener('openpass:photo-uploaded', async event => {
    const photo = event.detail?.photo;
    if (photo && (keepPhotoOnImport || !savedMasterPhoto)) await persistMasterPhoto(photo);
  });

  window.addEventListener('hashchange', route);
  async function route() {
    const editorMatch = location.hash.match(/^#\/editor\/([a-zA-Z0-9-]+)/);
    if (currentRecord && currentRecord.id !== editorMatch?.[1]) await saveCurrent();
    if (editorMatch) await openEditor(editorMatch[1]); else await renderLibrary();
  }
  applyLanguage(language);
  route();
})();
