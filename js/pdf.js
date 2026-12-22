/* Offline PDF export using the same renderer as the live preview. */
(function (global) {
  'use strict';

  function safeFilename(value) {
    return (value || 'OpenPass-CV').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9 _-]/g, '').trim().replace(/\s+/g, ' ').slice(0, 90) || 'OpenPass-CV';
  }

  function createExportHost() {
    const host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-10000px;top:0;width:210mm;background:#fff;pointer-events:none;z-index:-1;';
    document.body.appendChild(host);
    return host;
  }

  async function downloadPdf(cv, language, name, onProgress) {
    if (!global.html2canvas || !global.jspdf?.jsPDF) {
      await printPdf(cv, language, name);
      return;
    }
    const host = createExportHost();
    try {
      const pages = await global.FolioCVRenderer.render(cv, host, language);
      if (!pages.length) throw new Error('No pages to export');
      const pdf = new global.jspdf.jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4', compress: true });
      pdf.setProperties({ title: name || 'OpenPass CV', subject: 'Curriculum Vitae', creator: 'OpenPass CV', author: `${cv.profile.personalInformation.firstName} ${cv.profile.personalInformation.lastName}`.trim() || 'OpenPass CV' });
      pdf.setLanguage(FolioI18n.locale(language));
      for (let index = 0; index < pages.length; index += 1) {
        onProgress?.(index + 1, pages.length);
        const canvas = await global.html2canvas(pages[index], {
          backgroundColor: '#ffffff', scale: 2, useCORS: false, allowTaint: false,
          logging: false, imageTimeout: 10000, removeContainer: true,
          width: pages[index].scrollWidth, height: pages[index].scrollHeight,
          windowWidth: Math.max(1200, pages[index].scrollWidth), windowHeight: pages[index].scrollHeight
        });
        const image = canvas.toDataURL('image/jpeg', 0.96);
        if (index > 0) pdf.addPage('a4', 'portrait');
        pdf.addImage(image, 'JPEG', 0, 0, 595.28, 841.89, undefined, 'FAST');
      }
      pdf.save(safeFilename(name) + '.pdf');
    } finally {
      host.remove();
    }
  }

  async function printPdf(cv, language, name) {
    const host = createExportHost();
    try {
      await global.FolioCVRenderer.render(cv, host, language);
      const iframe = document.createElement('iframe');
      iframe.title = 'OpenPass CV print preview';
      iframe.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0;visibility:hidden;';
      const base = new URL('.', location.href).href;
      const markup = `<!doctype html><html lang="${FolioI18n.language(language)}"><head><meta charset="utf-8"><base href="${base}"><title>${safeFilename(name)}</title><link rel="stylesheet" href="styles/cv-templates.css"><style>@page{size:A4;margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important}.cv-page{margin:0!important;box-shadow:none!important;break-after:page;page-break-after:always}.cv-page:last-child{break-after:auto;page-break-after:auto}</style></head><body>${host.innerHTML}</body></html>`;
      iframe.srcdoc = markup;
      await new Promise(resolve => { iframe.onload = resolve; document.body.appendChild(iframe); });
      await iframe.contentDocument.fonts?.ready;
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => iframe.remove(), 60000);
    } finally {
      host.remove();
    }
  }

  global.FolioPDF = { downloadPdf, printPdf, safeFilename };
})(window);
