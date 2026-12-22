/* OpenPass CV renderer: Europass-faithful A4 templates, sanitisation and smart pagination. */
(function (global) {
  'use strict';

  const SECTIONS = [
    ['personal-information', 'personalInformation'],
    ['work-experience', 'workExperience'],
    ['education-training', 'educationTrainings'],
    ['language', 'languageSkills'],
    ['profile-skills', 'profileSkills'],
    ['certifications', 'certifications'],
    ['conference-seminar', 'conferenceSeminars'],
    ['creative-works', 'creativeWorks'],
    ['driving-licence', 'drivingLicence'],
    ['hobbies-interests', 'hobbiesInterests'],
    ['honour-award', 'honoursAwards'],
    ['membership', 'memberships'],
    ['projects', 'projects'],
    ['publication', 'publications'],
    ['recommendation', 'recommendations'],
    ['social-or-political-activity', 'socialOrPoliticalActivities'],
    ['volunteering', 'volunteering'],
    ['custom-section', 'customSections']
  ];

  const SECTION_ALIASES = {
    personalInformation: 'personal-information', workExperiences: 'work-experience',
    educationTrainings: 'education-training', languageSkills: 'language',
    profileSkills: 'profile-skills', conferenceSeminars: 'conference-seminar',
    creativeWorks: 'creative-works', drivingLicence: 'driving-licence',
    hobbiesInterests: 'hobbies-interests', honoursAwards: 'honour-award',
    socialOrPoliticalActivities: 'social-or-political-activity', customSections: 'custom-section'
  };

  const EXTRA_I18N = {
    en: {
      appName: 'OpenPass CV', continued: 'cont.', otherSkills: 'Other skills', language: 'Language',
      cefr: 'Common European Framework of Reference for Languages (CEFR)', date: 'Date', year: 'Year',
      place: 'Place', signature: 'Signature', profilePhoto: 'Profile photograph', signatureImage: 'Signature image',
      socialMedia: 'Social media', instantMessenger: 'Instant messenger', legalDocuments: 'Identity documents',
      workPermits: 'Work permits', studyFields: 'Field of study', nationalClassification: 'National classification',
      validUntil: 'Valid until', journalConference: 'Journal or conference', volumeIssuePages: 'Volume, issue and pages',
      doi: 'DOI', organisation: 'Organisation', organisationDepartment: 'Department',
      organisationBusinessSector: 'Business sector', organisationEmail: 'Organisation email', publication: 'Publication',
      position: 'Position', contact: 'Contact',
      male: 'Male', female: 'Female', otherGender: 'Other', doNotIndicate: 'Do not indicate',
      home: 'Home', work: 'Work', mobile: 'Mobile', otherContact: 'Other'
    },
    es: {
      appName: 'OpenPass CV', continued: 'continuación', otherSkills: 'Otras competencias', language: 'Idioma',
      cefr: 'Marco común europeo de referencia para las lenguas (MCER)', date: 'Fecha', year: 'Año',
      place: 'Lugar', signature: 'Firma', profilePhoto: 'Fotografía de perfil', signatureImage: 'Imagen de la firma',
      socialMedia: 'Redes sociales', instantMessenger: 'Mensajería instantánea', legalDocuments: 'Documentos de identidad',
      workPermits: 'Permisos de trabajo', studyFields: 'Campo de estudio', nationalClassification: 'Clasificación nacional',
      validUntil: 'Válido hasta', journalConference: 'Revista o congreso', volumeIssuePages: 'Volumen, número y páginas',
      doi: 'DOI', organisation: 'Organización', organisationDepartment: 'Departamento',
      organisationBusinessSector: 'Sector de actividad', organisationEmail: 'Correo de la organización', publication: 'Publicación',
      position: 'Puesto', contact: 'Contacto',
      male: 'Hombre', female: 'Mujer', otherGender: 'Otro', doNotIndicate: 'Prefiero no indicarlo',
      home: 'Casa', work: 'Trabajo', mobile: 'Móvil', otherContact: 'Otro'
    },
    pt: {
      appName: 'OpenPass CV', continued: 'continuação', otherSkills: 'Outras competências', language: 'Língua',
      cefr: 'Quadro Europeu Comum de Referência para as Línguas (QECR)', date: 'Data', year: 'Ano',
      place: 'Local', signature: 'Assinatura', profilePhoto: 'Fotografia de perfil', signatureImage: 'Imagem da assinatura',
      socialMedia: 'Redes sociais', instantMessenger: 'Mensagens instantâneas', legalDocuments: 'Documentos de identidade',
      workPermits: 'Autorizações de trabalho', studyFields: 'Área de estudo', nationalClassification: 'Classificação nacional',
      validUntil: 'Válido até', journalConference: 'Revista ou conferência', volumeIssuePages: 'Volume, número e páginas',
      doi: 'DOI', organisation: 'Organização', organisationDepartment: 'Departamento',
      organisationBusinessSector: 'Setor de atividade', organisationEmail: 'Email da organização', publication: 'Publicação',
      position: 'Cargo', contact: 'Contacto',
      male: 'Masculino', female: 'Feminino', otherGender: 'Outro', doNotIndicate: 'Prefiro não indicar',
      home: 'Casa', work: 'Trabalho', mobile: 'Telemóvel', otherContact: 'Outro'
    }
  };

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ICON_PATHS = {
    location: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
    email: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
    phone: 'M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.46.57 3.58.11.35.03.74-.25 1.01l-2.2 2.2z',
    website: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.08 16zm2.95-8H5.08a7.99 7.99 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
    social: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
    calendar: 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z',
    flag: 'M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6z',
    user: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'
  };

  function svgIcon(doc, name) {
    const svg = doc.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'cv-svg-icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = doc.createElementNS(SVG_NS, 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', ICON_PATHS[name] || ICON_PATHS.user);
    svg.appendChild(path);
    return svg;
  }

  function valueText(value) {
    if (value === null || value === undefined || value === false) return '';
    if (typeof value === 'string' || typeof value === 'number') return String(value).trim();
    if (Array.isArray(value)) return value.map(valueText).filter(Boolean).join(', ');
    if (typeof value === 'object') {
      for (const key of ['label', 'name', 'title', 'value']) {
        if (typeof value[key] === 'string' || typeof value[key] === 'number') return String(value[key]).trim();
      }
    }
    return '';
  }

  function firstText() {
    for (const value of arguments) {
      const result = valueText(value);
      if (result) return result;
    }
    return '';
  }

  function hasContent(value) {
    if (value === null || value === undefined || value === false) return false;
    if (typeof value === 'string') return value.replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, ' ').trim().length > 0;
    if (Array.isArray(value)) return value.some(hasContent);
    if (typeof value === 'object') return Object.values(value).some(hasContent);
    return Boolean(value);
  }

  function asArray(value) {
    if (Array.isArray(value)) return value;
    return value === null || value === undefined ? [] : [value];
  }

  function node(doc, tag, className, text) {
    const element = doc.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = String(text);
    return element;
  }

  function markSplit(element) {
    if (element) element.setAttribute('data-cv-split', '');
    return element;
  }

  function safeUrl(value) {
    if (!value) return '';
    const url = String(value).trim();
    if (!url || /[\u0000-\u001f\u007f]/.test(url) || /^\/\//.test(url)) return '';
    const protocol = url.match(/^([a-z][a-z\d+.-]*):/i);
    if (protocol) return /^(https?|mailto|tel)$/i.test(protocol[1]) ? url : '';
    if (/^[\\]/.test(url)) return '';
    return url;
  }

  function safeImage(value) {
    const source = value && typeof value === 'object'
      ? firstText(value.dataUrl, value.dataURL, value.data, value.src, value.url)
      : valueText(value);
    return /^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z\d+/=\s]+$/i.test(source) ? source : '';
  }

  function textWithBreaks(doc, value) {
    const fragment = doc.createDocumentFragment();
    const parts = String(value).split(/\r?\n/);
    parts.forEach((part, index) => {
      if (index) fragment.appendChild(node(doc, 'br'));
      fragment.appendChild(doc.createTextNode(part));
    });
    return fragment;
  }

  function sanitizeRich(doc, html) {
    const template = node(doc, 'template');
    template.innerHTML = String(html === null || html === undefined ? '' : html);
    const allowed = new Set(['P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'UL', 'OL', 'LI', 'SUB', 'SUP', 'A']);
    const blocked = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH', 'TEMPLATE', 'NOSCRIPT']);

    function clean(current) {
      if (current.nodeType === 3) return textWithBreaks(doc, current.nodeValue || '');
      if (current.nodeType !== 1) return doc.createDocumentFragment();
      if (blocked.has(current.tagName)) return doc.createDocumentFragment();
      if (!allowed.has(current.tagName)) {
        const unwrapped = doc.createDocumentFragment();
        Array.from(current.childNodes).forEach((child) => unwrapped.appendChild(clean(child)));
        return unwrapped;
      }
      const cleaned = node(doc, current.tagName.toLowerCase());
      if (current.tagName === 'A') {
        const href = safeUrl(current.getAttribute('href'));
        if (href) {
          cleaned.setAttribute('href', href);
          cleaned.setAttribute('rel', 'noopener noreferrer');
          if (/^https?:/i.test(href)) cleaned.setAttribute('target', '_blank');
        }
        const title = current.getAttribute('title');
        if (title) cleaned.setAttribute('title', title.slice(0, 300));
      }
      Array.from(current.childNodes).forEach((child) => cleaned.appendChild(clean(child)));
      return cleaned;
    }

    const cleaned = doc.createDocumentFragment();
    Array.from(template.content.childNodes).forEach((child) => cleaned.appendChild(clean(child)));
    const normalised = doc.createDocumentFragment();
    let paragraph = null;
    Array.from(cleaned.childNodes).forEach((child) => {
      const isBlock = child.nodeType === 1 && /^(P|UL|OL)$/.test(child.tagName);
      if (isBlock) {
        normalised.appendChild(child);
        paragraph = null;
        return;
      }
      if (child.nodeType === 3 && !(child.nodeValue || '').trim()) return;
      if (!paragraph) {
        paragraph = node(doc, 'p');
        normalised.appendChild(paragraph);
      }
      paragraph.appendChild(child);
    });
    return normalised;
  }

  function makeContext(cv, language) {
    if (!global.FolioI18n) throw new Error('FolioI18n must be loaded before FolioCVRenderer.');
    global.FolioI18n.registerCv(EXTRA_I18N);
    const supported = ['en', 'es', 'pt'];
    const requested = supported.includes(language) ? language : '';
    const profileLanguage = supported.includes(cv && cv.profile && cv.profile.language) ? cv.profile.language : 'en';
    const lang = requested || profileLanguage;
    const preference = cv.profile.preference || {};
    return {
      language: lang,
      templateName: normaliseTemplateName(cv.template && cv.template.templateName),
      dateFormat: preference.dateFormat || 'dd/MM/yyyy',
      t: (key) => global.FolioI18n.t(lang, key),
      date: (value) => global.FolioI18n.formatDate(valueText(value), lang, preference.dateFormat || 'dd/MM/yyyy'),
      range: (start, end, ongoing) => global.FolioI18n.dateRange(
        valueText(start), valueText(end), ongoing === true || ongoing === 'true', lang, preference.dateFormat || 'dd/MM/yyyy'
      )
    };
  }

  function formatAddress(address) {
    if (!address) return '';
    if (typeof address === 'string') return address.trim();
    const street = [address.addressPart1, address.addressPart2].map(valueText).filter(Boolean).join(', ');
    const cityLine = [address.postalCode, address.city].map(valueText).filter(Boolean).join(' ');
    return [street, cityLine, valueText(address.country)].filter(Boolean).join(', ');
  }

  function formatCityCountry(address) {
    if (!address) return '';
    if (typeof address === 'string') return address.trim();
    return [valueText(address.city), valueText(address.country)].filter(Boolean).join(', ');
  }

  function formatPlace(place) {
    if (!place) return '';
    if (typeof place === 'string') return place.trim();
    return [valueText(place.city), valueText(place.country)].filter(Boolean).join(', ');
  }

  function linkNode(doc, item, fallbackLabel) {
    const url = typeof item === 'string' ? item : firstText(item && (item.url || item.href), item && item.value);
    const label = typeof item === 'string' ? item : firstText(item && item.label, item && item.title, item && item.name, url, fallbackLabel);
    const href = safeUrl(url);
    const element = node(doc, href ? 'a' : 'span', 'cv-link', label || url);
    if (href) {
      element.setAttribute('href', href);
      element.setAttribute('rel', 'noopener noreferrer');
      if (/^https?:/i.test(href)) element.setAttribute('target', '_blank');
    }
    return element;
  }

  function contactValue(doc, label, href) {
    const url = safeUrl(href);
    const result = node(doc, url ? 'a' : 'span', 'cv-contact-value', label);
    if (url) {
      result.setAttribute('href', url);
      result.setAttribute('rel', 'noopener noreferrer');
    }
    return result;
  }

  function translatedOption(value, ctx, mapping) {
    const raw = valueText(value);
    const key = mapping[raw.toLowerCase()];
    return key ? ctx.t(key) : raw;
  }

  function legalText(record, ctx) {
    if (typeof record === 'string') return record.trim();
    const kind = firstText(record && record.label, record && record.title, record && record.name,
      record && record.type, record && record.documentType, record && record.country, record && record.value);
    const number = firstText(record && record.number, record && record.identifier);
    const valid = ctx.date(record && (record.validUntil || record.expiryDate || record.expirationDate));
    return [[kind, number].filter(Boolean).join(' · '), valid].filter(Boolean).join(' — ');
  }

  /* Collect structured personal contact items once for all 4 templates */
  function collectContactItems(doc, ctx, personal) {
    const items = [];
    const nationalities = valueText(personal.nationalities);
    if (nationalities) items.push({ icon: 'flag', label: ctx.t('nationality'), node: doc.createTextNode(nationalities) });
    asArray(personal.phones).forEach((item) => {
      const phone = typeof item === 'string' ? item : [item && item.phonePrefix, item && item.phoneNumber].map(valueText).filter(Boolean).join(' ');
      const type = item && typeof item === 'object' ? valueText(item.phoneNumberType || item.type) : '';
      const localisedType = translatedOption(type, ctx, { home: 'home', work: 'work', mobile: 'mobile', other: 'otherContact' });
      if (phone) items.push({ icon: 'phone', label: ctx.t('phone') + (localisedType ? ' (' + localisedType + ')' : ''), node: contactValue(doc, phone, 'tel:' + phone.replace(/[^+\d]/g, '')) });
    });
    asArray(personal.emails).forEach((item) => {
      const email = typeof item === 'string' ? item : firstText(item && item.email, item && item.address, item && item.value);
      if (email) items.push({ icon: 'email', label: ctx.t('email'), node: contactValue(doc, email, 'mailto:' + email) });
    });
    asArray(personal.addresses).forEach((item) => {
      const address = formatAddress(item);
      if (address) items.push({ icon: 'location', label: ctx.t('address'), node: doc.createTextNode(address) });
    });
    asArray(personal.websites).forEach((item) => {
      const url = typeof item === 'string' ? item : firstText(item && item.url, item && item.value);
      if (url) items.push({ icon: 'website', label: ctx.t('website'), node: linkNode(doc, item, ctx.t('website')) });
    });
    asArray(personal.socialMediaWebsites).forEach((item) => {
      const provider = item && typeof item === 'object' ? valueText(item.provider) : '';
      const username = item && typeof item === 'object' ? valueText(item.username) : '';
      const label = [provider, username].filter(Boolean).join(': ') || valueText(item);
      const url = item && typeof item === 'object' ? item.url : item;
      if (label || url) items.push({ icon: 'social', label: ctx.t('socialMedia'), node: linkNode(doc, { url: url, label: label }, ctx.t('socialMedia')) });
    });
    asArray(personal.instantMessengers).forEach((item) => {
      const label = item && typeof item === 'object'
        ? [valueText(item.provider), valueText(item.username || item.account)].filter(Boolean).join(': ')
        : valueText(item);
      if (label) items.push({ icon: 'social', label: ctx.t('instantMessenger'), node: doc.createTextNode(label) });
    });
    if (personal.dateOfBirth) items.push({ icon: 'calendar', label: ctx.t('dateOfBirth'), node: doc.createTextNode(ctx.date(personal.dateOfBirth)) });
    const birthplace = formatPlace(personal.birthplace);
    if (birthplace) items.push({ icon: 'location', label: ctx.t('placeOfBirth'), node: doc.createTextNode(birthplace) });
    if (hasContent(personal.sex)) items.push({ icon: 'user', label: ctx.t('gender'), node: doc.createTextNode(translatedOption(personal.sex, ctx, { male: 'male', female: 'female', other: 'otherGender', 'do not indicate': 'doNotIndicate' })) });
    asArray(personal.legalDocuments).forEach((item) => {
      const val = legalText(item, ctx);
      if (val) items.push({ icon: 'user', label: ctx.t('legalDocuments'), node: doc.createTextNode(val) });
    });
    asArray(personal.workPermits).forEach((item) => {
      const val = legalText(item, ctx);
      if (val) items.push({ icon: 'flag', label: ctx.t('workPermits'), node: doc.createTextNode(val) });
    });
    return items;
  }

  function createPhotoFrame(doc, ctx, picture) {
    const frame = node(doc, 'div', 'cv-personal-hero__photo');
    const image = node(doc, 'img', 'cv-personal-hero__image');
    image.setAttribute('src', picture);
    image.setAttribute('alt', ctx.t('profilePhoto'));
    image.setAttribute('draggable', 'false');
    frame.appendChild(image);
    return frame;
  }

  /* Build Personal Information adapted per Europass template */
  function buildPersonal(doc, ctx, cv) {
    const personal = cv.profile.personalInformation || {};
    const first = valueText(personal.firstName);
    const last = valueText(personal.lastName);
    const motto = valueText(personal.personalMottoLine);
    const picture = safeImage(cv.profilePicture || cv.profile.profilePicture);
    const contacts = collectContactItems(doc, ctx, personal);
    const hasAbout = hasContent(personal.personalDescription);
    const tpl = ctx.templateName;

    if (tpl === 'classic') {
      const header = node(doc, 'header', 'cv-formal-header cv-block');
      if (picture) header.appendChild(createPhotoFrame(doc, ctx, picture));
      const body = node(doc, 'div', 'cv-formal-header__body');
      if (first || last || motto) {
        const top = node(doc, 'div', 'cv-formal-header__top');
        if (first || last) {
          const h1 = node(doc, 'h1', 'cv-personal-hero__name');
          if (first) h1.appendChild(node(doc, 'span', 'cv-fn', first + (last ? ' ' : '')));
          if (last) h1.appendChild(node(doc, 'span', 'cv-ln', last));
          top.appendChild(h1);
        }
        if (motto) top.appendChild(node(doc, 'p', 'cv-personal-hero__motto', motto));
        body.appendChild(top);
      }
      if (contacts.length) {
        const list = node(doc, 'div', 'cv-formal-details');
        contacts.forEach((item) => {
          const span = node(doc, 'span', 'cv-formal-detail');
          span.appendChild(node(doc, 'strong', '', item.label + ':'));
          span.appendChild(item.node);
          list.appendChild(span);
        });
        body.appendChild(list);
      }
      if (hasAbout) {
        const about = node(doc, 'div', 'cv-formal-about');
        about.appendChild(node(doc, 'span', 'cv-formal-about__label', ctx.t('aboutMe') + ':'));
        const rich = node(doc, 'div', 'cv-rich');
        rich.appendChild(sanitizeRich(doc, personal.personalDescription));
        about.appendChild(rich);
        body.appendChild(about);
      }
      header.appendChild(body);
      return [makeSection(doc, 'personal-information', '', [header])];
    }

    if (tpl === 'sidebar') {
      const box = node(doc, 'div', 'cv-sidebar-personal cv-block');
      if (picture) box.appendChild(createPhotoFrame(doc, ctx, picture));
      if (first || last) {
        const h1 = node(doc, 'h1', 'cv-personal-hero__name');
        if (first) h1.appendChild(node(doc, 'span', 'cv-fn', first));
        if (last) h1.appendChild(node(doc, 'span', 'cv-ln', last));
        box.appendChild(h1);
      }
      if (motto) box.appendChild(node(doc, 'p', 'cv-personal-hero__motto', motto));
      if (contacts.length) {
        box.appendChild(node(doc, 'h2', 'cv-sidebar-contact-title', ctx.t('contact')));
        const list = node(doc, 'div', 'cv-sidebar-contact-list');
        contacts.forEach((item) => {
          const row = node(doc, 'div', 'cv-sidebar-contact-item');
          row.appendChild(svgIcon(doc, item.icon));
          const val = node(doc, 'span');
          val.appendChild(item.node);
          row.appendChild(val);
          list.appendChild(row);
        });
        box.appendChild(list);
      }
      if (hasAbout) {
        const about = node(doc, 'div', 'cv-sidebar-about');
        const label = node(doc, 'div', 'cv-detail__label', ctx.t('aboutMe'));
        const rich = node(doc, 'div', 'cv-rich');
        rich.appendChild(sanitizeRich(doc, personal.personalDescription));
        about.appendChild(label);
        about.appendChild(rich);
        box.appendChild(about);
      }
      return [makeSection(doc, 'personal-information', '', [box])];
    }

    if (tpl === 'modern') {
      const sections = [];
      const header = node(doc, 'header', 'cv-modern-header cv-block');
      if (picture) header.appendChild(createPhotoFrame(doc, ctx, picture));
      const info = node(doc, 'div', 'cv-modern-header__info');
      if (first || last) info.appendChild(node(doc, 'h1', 'cv-personal-hero__name', [first, last].filter(Boolean).join(' ')));
      if (contacts.length) {
        const list = node(doc, 'div', 'cv-modern-details');
        contacts.forEach((item) => {
          const row = node(doc, 'span', 'cv-modern-detail');
          row.appendChild(svgIcon(doc, item.icon));
          row.appendChild(item.node);
          list.appendChild(row);
        });
        info.appendChild(list);
      }
      header.appendChild(info);
      sections.push(makeSection(doc, 'personal-information', '', [header]));

      if (motto) {
        const posBlock = node(doc, 'div', 'cv-entry cv-block');
        posBlock.appendChild(node(doc, 'p', 'cv-rich', motto));
        sections.push(makeSection(doc, 'personal-position', ctx.t('position'), [posBlock]));
      }
      if (hasAbout) {
        const aboutBlock = node(doc, 'div', 'cv-entry cv-block');
        const rich = markSplit(node(doc, 'div', 'cv-rich'));
        rich.appendChild(sanitizeRich(doc, personal.personalDescription));
        aboutBlock.appendChild(rich);
        sections.push(makeSection(doc, 'personal-about', ctx.t('aboutMe'), [aboutBlock]));
      }
      return sections.filter(Boolean);
    }

    /* Template 4: timeline / editorial */
    const sections = [];
    const header = node(doc, 'header', 'cv-timeline-header cv-block');
    const photoSlot = node(doc, 'div', 'cv-timeline-header__photo-slot');
    if (picture) photoSlot.appendChild(createPhotoFrame(doc, ctx, picture));
    header.appendChild(photoSlot);
    const info = node(doc, 'div', 'cv-timeline-header__info');
    if (first || last) info.appendChild(node(doc, 'h1', 'cv-personal-hero__name', [first, last].filter(Boolean).join(' ')));
    if (motto) info.appendChild(node(doc, 'p', 'cv-personal-hero__motto', motto));
    if (contacts.length) {
      const list = node(doc, 'div', 'cv-modern-details');
      contacts.forEach((item) => {
        const row = node(doc, 'span', 'cv-modern-detail');
        row.appendChild(svgIcon(doc, item.icon));
        row.appendChild(item.node);
        list.appendChild(row);
      });
      info.appendChild(list);
    }
    header.appendChild(info);
    sections.push(makeSection(doc, 'personal-information', '', [header]));

    if (hasAbout) {
      const aboutEntry = createEntry(doc, ctx, '', '', '', 'cv-personal-about');
      const rich = markSplit(node(doc, 'div', 'cv-rich'));
      rich.appendChild(sanitizeRich(doc, personal.personalDescription));
      entryBodyTarget(aboutEntry).appendChild(rich);
      sections.push(makeSection(doc, 'personal-about', ctx.t('aboutMe'), [aboutEntry]));
    }
    return sections.filter(Boolean);
  }

  function entryBodyTarget(entry) {
    return entry.querySelector('.cv-entry__main') || entry;
  }

  /* Unified entry factory producing exact Europass layout per template */
  function createEntry(doc, ctx, title, date, subtitle, className, dateLineLocation) {
    const tpl = ctx.templateName;
    const entry = node(doc, 'article', 'cv-entry cv-block' + (className ? ' ' + className : ''));

    if (tpl === 'timeline') {
      const aside = node(doc, 'div', 'cv-entry__aside');
      if (date) aside.textContent = '[ ' + date + ' ]';
      const main = node(doc, 'div', 'cv-entry__main');
      entry.appendChild(aside);
      entry.appendChild(main);
      if (title || subtitle) {
        const header = node(doc, 'header', 'cv-entry__header');
        if (title) header.appendChild(node(doc, 'h3', 'cv-entry__title', title));
        if (subtitle) {
          const subLine = [subtitle, dateLineLocation].filter(Boolean).join(' — ');
          header.appendChild(node(doc, 'div', 'cv-entry__subtitle', subLine));
        }
        main.appendChild(header);
      }
      return entry;
    }

    if (tpl === 'classic') {
      if (title || date || subtitle) {
        const header = node(doc, 'header', 'cv-entry__header');
        const dateParts = [date, dateLineLocation].filter(Boolean);
        if (dateParts.length) header.appendChild(node(doc, 'div', 'cv-entry__date-line', dateParts.join(' – ')));
        if (title || subtitle) {
          const row = node(doc, 'div', 'cv-entry__title-row');
          if (title) row.appendChild(node(doc, 'h3', 'cv-entry__title', title));
          if (subtitle) row.appendChild(node(doc, 'span', 'cv-entry__subtitle-inline', (title ? ' – ' : '') + subtitle));
          header.appendChild(row);
        }
        entry.appendChild(header);
      }
      return entry;
    }

    if (tpl === 'sidebar') {
      if (title || date || subtitle) {
        const header = node(doc, 'header', 'cv-entry__header');
        const dateParts = [date, dateLineLocation].filter(Boolean);
        if (dateParts.length) header.appendChild(node(doc, 'div', 'cv-entry__date-line', dateParts.join(' • ')));
        if (title) header.appendChild(node(doc, 'h3', 'cv-entry__title', title));
        if (subtitle) header.appendChild(node(doc, 'div', 'cv-entry__subtitle', subtitle));
        entry.appendChild(header);
      }
      return entry;
    }

    /* modern (cv-3) */
    if (title || date || subtitle) {
      const header = node(doc, 'header', 'cv-entry__header');
      if (title || date) {
        const row = node(doc, 'div', 'cv-entry__title-row');
        if (title) row.appendChild(node(doc, 'h3', 'cv-entry__title', title));
        if (date) row.appendChild(node(doc, 'span', 'cv-entry__date', date));
        header.appendChild(row);
      }
      const subParts = [subtitle, dateLineLocation].filter(Boolean);
      if (subParts.length) header.appendChild(node(doc, 'div', 'cv-entry__subtitle', subParts.join(' - ')));
      entry.appendChild(header);
    }
    return entry;
  }

  function addInlineMeta(entry, doc, pairs) {
    const valid = pairs.filter((pair) => pair && hasContent(pair.value));
    if (!valid.length) return;
    const target = entryBodyTarget(entry);
    const bar = markSplit(node(doc, 'div', 'cv-meta-inline'));
    valid.forEach((pair) => {
      const item = node(doc, 'span', 'cv-meta-inline__item');
      item.appendChild(node(doc, 'strong', '', pair.label + ': '));
      if (pair.value && pair.value.nodeType) item.appendChild(pair.value);
      else item.appendChild(doc.createTextNode(valueText(pair.value)));
      bar.appendChild(item);
    });
    target.appendChild(bar);
  }

  function metaList(entry, doc, className) {
    const target = entryBodyTarget(entry);
    let list = Array.from(target.children).find((child) => child.classList.contains('cv-meta-list'));
    if (!list) {
      list = markSplit(node(doc, 'div', 'cv-meta-list' + (className ? ' ' + className : '')));
      target.appendChild(list);
    }
    return list;
  }

  function addMeta(entry, doc, label, value, className) {
    if (value && value.nodeType) {
      if (!value.textContent.trim()) return;
    } else if (!hasContent(value)) return;
    const row = node(doc, 'div', 'cv-meta' + (className ? ' ' + className : ''));
    row.appendChild(node(doc, 'span', 'cv-meta__label', label));
    const content = node(doc, 'span', 'cv-meta__value');
    if (value && value.nodeType) content.appendChild(value);
    else content.textContent = valueText(value);
    row.appendChild(content);
    metaList(entry, doc).appendChild(row);
  }

  function addRich(entry, doc, label, html) {
    if (!hasContent(html)) return;
    const rich = markSplit(node(doc, 'div', 'cv-rich'));
    rich.appendChild(sanitizeRich(doc, html));
    if (!rich.textContent.trim() && !rich.querySelector('br')) return;
    const detail = node(doc, 'div', 'cv-detail');
    if (label) detail.appendChild(node(doc, 'div', 'cv-detail__label', label));
    detail.appendChild(rich);
    entryBodyTarget(entry).appendChild(detail);
  }

  function addLinks(entry, doc, ctx) {
    const seen = new Set();
    const items = [];
    for (let index = 3; index < arguments.length; index += 1) {
      asArray(arguments[index]).forEach((item) => {
        if (!hasContent(item)) return;
        const url = typeof item === 'string' ? item : firstText(item && (item.url || item.href), item && item.value);
        const label = typeof item === 'string' ? item : firstText(item && item.label, item && item.title, url);
        const key = (url || label).trim();
        if (key && !seen.has(key)) {
          seen.add(key);
          items.push(item);
        }
      });
    }
    if (!items.length) return;
    const detail = node(doc, 'div', 'cv-detail cv-detail--links');
    detail.appendChild(node(doc, 'div', 'cv-detail__label', ctx.t('links')));
    const list = markSplit(node(doc, 'div', 'cv-link-list'));
    items.forEach((item) => {
      const wrapper = node(doc, 'div', 'cv-link-list__item');
      wrapper.appendChild(linkNode(doc, item, ctx.t('links')));
      list.appendChild(wrapper);
    });
    detail.appendChild(list);
    entryBodyTarget(entry).appendChild(detail);
  }

  function makeSection(doc, id, title, blocks, className) {
    const usable = blocks.filter(Boolean);
    if (!usable.length) return null;
    const section = node(doc, 'section', 'cv-section cv-section--' + id + (className ? ' ' + className : ''));
    section.setAttribute('data-cv-section', id);
    if (title) {
      const header = node(doc, 'header', 'cv-section__header');
      header.appendChild(node(doc, 'h2', 'cv-section__title', title));
      header.appendChild(node(doc, 'span', 'cv-section__rule'));
      section.appendChild(header);
    }
    const body = node(doc, 'div', 'cv-section__body');
    usable.forEach((block) => body.appendChild(block));
    section.appendChild(body);
    return section;
  }

  function buildWorkEntry(doc, ctx, record, grouped) {
    const employer = record.employerDetails || {};
    const work = record.workExperience || record;
    const occupation = firstText(work.occupation, work.title, record.title, employer.employer);
    const organisation = valueText(employer.employer || record.employer);
    const cityCountry = formatCityCountry(employer.organisationAddress || work.location);
    const entry = createEntry(doc, ctx, occupation, ctx.range(work.startDate, work.endDate, work.ongoing),
      organisation, grouped ? 'cv-entry--grouped' : 'cv-entry--solid', cityCountry);
    const fullAddress = formatAddress(employer.organisationAddress || work.location);
    const metaPairs = [];
    if (employer.organisationDepartment) metaPairs.push({ label: ctx.t('organisationDepartment'), value: employer.organisationDepartment });
    if (employer.organisationBusinessSector) metaPairs.push({ label: ctx.t('organisationBusinessSector'), value: employer.organisationBusinessSector });
    if (fullAddress && fullAddress !== cityCountry) metaPairs.push({ label: ctx.t('address'), value: fullAddress });
    if (employer.organisationContactEmail) {
      const email = valueText(employer.organisationContactEmail);
      metaPairs.push({ label: ctx.t('organisationEmail'), value: contactValue(doc, email, 'mailto:' + email) });
    }
    addInlineMeta(entry, doc, metaPairs);
    if (ctx.templateName === 'classic' && (metaPairs.length || hasContent(work.mainActivities || work.description))) {
      entryBodyTarget(entry).appendChild(node(doc, 'div', 'cv-employer-divider'));
    }
    addRich(entry, doc, ctx.templateName === 'classic' ? '' : ctx.t('mainActivities'), work.mainActivities || work.description);
    addLinks(entry, doc, ctx, work.links,
      employer.organisationWebsite ? { url: employer.organisationWebsite, label: ctx.t('website') } : null);
    return occupation || organisation || entry.children.length ? entry : null;
  }

  function buildWork(doc, ctx, cv) {
    const work = cv.profile.workExperiences || {};
    const blocks = [];
    asArray(work.solidWorkExperiences).filter(hasContent).forEach((record) => {
      const entry = buildWorkEntry(doc, ctx, record, false);
      if (entry) blocks.push(entry);
    });
    asArray(work.groupedWorkExperiences).filter(hasContent).forEach((group) => {
      const positions = asArray(group.workExperiences || group.positions || group.experiences || group.records).filter(hasContent);
      if (!positions.length) {
        const entry = buildWorkEntry(doc, ctx, group, true);
        if (entry) blocks.push(entry);
        return;
      }
      positions.forEach((position) => {
        const combined = position.employerDetails || position.workExperience ? position : {
          employerDetails: group.employerDetails || {},
          workExperience: position
        };
        if (!combined.employerDetails && group.employerDetails) combined.employerDetails = group.employerDetails;
        const entry = buildWorkEntry(doc, ctx, combined, true);
        if (entry) blocks.push(entry);
      });
    });
    return makeSection(doc, 'work-experience', ctx.t('workExperience'), blocks);
  }

  function buildEducation(doc, ctx, cv) {
    const blocks = asArray(cv.profile.educationTrainings).filter(hasContent).map((record) => {
      const location = [valueText(record.city), valueText(record.country)].filter(Boolean).join(', ');
      const entry = createEntry(doc, ctx, firstText(record.qualification, record.title),
        ctx.range(record.startDate, record.endDate, record.ongoing), valueText(record.organisationName),
        'cv-entry--education', location);
      const credits = [valueText(record.numberOfCredits), valueText(record.typeOfCredits)].filter(Boolean).join(' ');
      addInlineMeta(entry, doc, [
        { label: ctx.t('studyFields'), value: valueText(record.studyFields) },
        { label: ctx.t('eqf'), value: record.eqf },
        { label: ctx.t('finalGrade'), value: record.finalGrade },
        { label: ctx.t('credits'), value: credits },
        { label: ctx.t('learningMode'), value: record.learningMode },
        { label: ctx.t('thesis'), value: record.thesis },
        { label: ctx.t('nationalClassification'), value: record.nationalClassification },
        { label: ctx.t('validUntil'), value: ctx.date(record.validUntil) }
      ]);
      addRich(entry, doc, '', record.description);
      addLinks(entry, doc, ctx, record.links, record.website ? { url: record.website, label: ctx.t('website') } : null);
      return entry;
    });
    return makeSection(doc, 'education-training', ctx.t('educationTrainings'), blocks);
  }

  function buildLanguages(doc, ctx, cv) {
    const skills = cv.profile.languageSkills || {};
    const blocks = [];
    const native = asArray(skills.nativeLanguages).map((item) => firstText(item && item.language, item)).filter(Boolean);
    if (native.length) {
      const entry = createEntry(doc, ctx, '', '', '', 'cv-language-native');
      const row = node(doc, 'div', 'cv-language-native-row');
      row.appendChild(node(doc, 'span', 'cv-language-native-label', ctx.t('motherTongue') + ':'));
      row.appendChild(node(doc, 'span', 'cv-language-native-values', native.join(' | ')));
      entryBodyTarget(entry).appendChild(row);
      blocks.push(entry);
    }

    const others = asArray(skills.otherLanguages).filter(hasContent);
    if (others.length) {
      if (ctx.templateName === 'sidebar') {
        const entry = createEntry(doc, ctx, ctx.t('otherLanguages'), '', '', 'cv-language-rows-entry');
        const list = markSplit(node(doc, 'div', 'cv-lang-rows'));
        others.forEach((record) => {
          const item = node(doc, 'div', 'cv-lang-row');
          item.appendChild(node(doc, 'div', 'cv-lang-row__name', firstText(record.language, record.name)));
          const grid = node(doc, 'div', 'cv-lang-row__grid');
          ['listening', 'reading', 'spokenInteraction', 'spokenProduction', 'writing'].forEach((key) => {
            const cell = node(doc, 'div', 'cv-lang-cell');
            cell.appendChild(node(doc, 'span', 'cv-lang-cell__label', ctx.t(key)));
            cell.appendChild(node(doc, 'span', 'cv-lang-cell__level', valueText(record[key]) || '—'));
            grid.appendChild(cell);
          });
          item.appendChild(grid);
          list.appendChild(item);
        });
        entryBodyTarget(entry).appendChild(list);
        blocks.push(entry);
      } else if (ctx.templateName === 'modern') {
        const entry = createEntry(doc, ctx, ctx.t('otherLanguages'), '', '', 'cv-language-grid-entry');
        const grid = markSplit(node(doc, 'div', 'cv-lang-grid'));
        others.forEach((record) => {
          const card = node(doc, 'div', 'cv-lang-card');
          card.appendChild(node(doc, 'div', 'cv-lang-card__name', firstText(record.language, record.name)));
          const levels = node(doc, 'div', 'cv-lang-card__levels');
          ['listening', 'reading', 'writing', 'spokenProduction', 'spokenInteraction'].forEach((key) => {
            const item = node(doc, 'span');
            item.appendChild(doc.createTextNode(ctx.t(key) + ': '));
            item.appendChild(node(doc, 'strong', '', valueText(record[key]) || '—'));
            levels.appendChild(item);
          });
          card.appendChild(levels);
          grid.appendChild(card);
        });
        entryBodyTarget(entry).appendChild(grid);
        blocks.push(entry);
      } else {
        /* Classic & Timeline use the authentic striped Europass CEFR table */
        const entry = createEntry(doc, ctx, ctx.t('otherLanguages'), '', '', 'cv-language-table-entry');
        const table = node(doc, 'table', 'cv-language-table');
        table.appendChild(node(doc, 'caption', 'cv-table-caption', ctx.t('cefr')));
        const head = node(doc, 'thead');
        const first = node(doc, 'tr');
        const languageHeader = node(doc, 'th', '', '');
        languageHeader.rowSpan = 2;
        languageHeader.scope = 'col';
        first.appendChild(languageHeader);
        const understanding = node(doc, 'th', '', ctx.t('understanding'));
        understanding.colSpan = 2;
        understanding.scope = 'colgroup';
        first.appendChild(understanding);
        const speaking = node(doc, 'th', '', ctx.t('speaking'));
        speaking.colSpan = 2;
        speaking.scope = 'colgroup';
        first.appendChild(speaking);
        const writing = node(doc, 'th', '', ctx.t('writing'));
        writing.rowSpan = 2;
        writing.scope = 'col';
        first.appendChild(writing);
        head.appendChild(first);
        const second = node(doc, 'tr');
        ['listening', 'reading', 'spokenInteraction', 'spokenProduction'].forEach((key) => {
          const cell = node(doc, 'th', '', ctx.t(key));
          cell.scope = 'col';
          second.appendChild(cell);
        });
        head.appendChild(second);
        table.appendChild(head);
        const body = markSplit(node(doc, 'tbody'));
        others.forEach((record) => {
          const row = node(doc, 'tr');
          row.appendChild(node(doc, 'th', '', firstText(record.language, record.name)));
          ['listening', 'reading', 'spokenInteraction', 'spokenProduction', 'writing'].forEach((key) => {
            row.appendChild(node(doc, 'td', '', valueText(record[key]) || '—'));
          });
          body.appendChild(row);
        });
        table.appendChild(body);
        entryBodyTarget(entry).appendChild(table);
        blocks.push(entry);
      }
    }

    if (skills.showGuidanceLevelSentence !== false && others.length) {
      const note = createEntry(doc, ctx, '', '', '', 'cv-language-note-entry');
      entryBodyTarget(note).appendChild(node(doc, 'p', 'cv-language-note', ctx.t('languageNote')));
      blocks.push(note);
    }
    return makeSection(doc, 'language', ctx.t('languageSkills'), blocks);
  }

  function skillList(doc, skills) {
    const list = markSplit(node(doc, 'div', 'cv-inline-list cv-skills-list'));
    asArray(skills).filter(hasContent).forEach((skill) => {
      list.appendChild(node(doc, 'span', 'cv-inline-list__item cv-skill', firstText(skill && skill.label, skill)));
    });
    return list;
  }

  function buildSkills(doc, ctx, cv) {
    const skills = cv.profile.profileSkills || {};
    const blocks = [];
    if (asArray(skills.other).some(hasContent)) {
      const entry = createEntry(doc, ctx, ctx.t('otherSkills'), '', '', 'cv-skill-group');
      entryBodyTarget(entry).appendChild(skillList(doc, skills.other));
      blocks.push(entry);
    }
    asArray(skills.groups).filter(hasContent).forEach((group) => {
      const entry = createEntry(doc, ctx, firstText(group.name, group.title) || ctx.t('profileSkills'), '', '', 'cv-skill-group');
      entryBodyTarget(entry).appendChild(skillList(doc, group.skills || group.items));
      blocks.push(entry);
    });
    return makeSection(doc, 'profile-skills', ctx.t('profileSkills'), blocks);
  }

  function buildDriving(doc, ctx, cv) {
    const driving = cv.profile.drivingLicence || {};
    const blocks = [];
    const licences = asArray(driving.licences).filter(hasContent);
    if (licences.length) {
      const entry = createEntry(doc, ctx, '', '', '', 'cv-driving-licences');
      const list = markSplit(node(doc, 'div', 'cv-chip-list cv-driving-list'));
      licences.forEach((licence) => {
        const label = firstText(licence && licence.category, licence && licence.licence, licence);
        const valid = licence && typeof licence === 'object' ? ctx.date(licence.validUntil || licence.expiryDate) : '';
        list.appendChild(node(doc, 'span', 'cv-chip cv-driving-licence', [label, valid].filter(Boolean).join(' — ')));
      });
      entryBodyTarget(entry).appendChild(list);
      blocks.push(entry);
    }
    if (hasContent(driving.custom)) {
      const custom = createEntry(doc, ctx, '', '', '', 'cv-driving-custom');
      addRich(custom, doc, '', driving.custom);
      blocks.push(custom);
    }
    return makeSection(doc, 'driving-licence', ctx.t('drivingLicence'), blocks);
  }

  function buildStandard(doc, ctx, cv, id, key) {
    const title = ctx.t(key);
    const blocks = asArray(cv.profile[key]).filter(hasContent).map((record) => {
      const recordTitle = firstText(record.title, record.qualification, record.name);
      const subtitle = firstText(record.institution, record.organisationName, record.awardingInstitution,
        record.issuingOrganisation, record.role);
      let date = '';
      if (record.date) date = ctx.date(record.date);
      else if (record.year) date = ctx.date(record.year);
      else date = ctx.range(record.startDate, record.endDate, record.ongoing);
      const location = record.location || [valueText(record.city), valueText(record.country)].filter(Boolean).join(', ');
      const entry = createEntry(doc, ctx, recordTitle, date, subtitle, 'cv-entry--' + id, location);

      if (key === 'certifications') {
        addInlineMeta(entry, doc, [{ label: ctx.t('learningMode'), value: record.learningMode }]);
      } else if (key === 'publications') {
        addInlineMeta(entry, doc, [
          { label: ctx.t('authors'), value: record.authors },
          { label: ctx.t('journalConference'), value: record.journalConference },
          { label: ctx.t('volumeIssuePages'), value: record.volumeIssuePages },
          { label: ctx.t('publisher'), value: record.publisher },
          { label: ctx.t('reference'), value: record.reference },
          { label: ctx.t('doi'), value: record.doi }
        ]);
      } else if (key === 'recommendations') {
        addInlineMeta(entry, doc, [
          { label: ctx.t('email'), value: record.email ? contactValue(doc, valueText(record.email), 'mailto:' + valueText(record.email)) : '' },
          { label: ctx.t('phone'), value: record.phone }
        ]);
      } else if (key === 'projects') {
        addInlineMeta(entry, doc, [
          { label: ctx.t('role'), value: record.role },
          { label: ctx.t('organisation'), value: record.organisation || record.institution }
        ]);
      }
      addRich(entry, doc, '', record.description || record.content);
      addLinks(entry, doc, ctx, record.links, record.doi && /^https?:/i.test(valueText(record.doi)) ? record.doi : null);
      return entry;
    });
    return makeSection(doc, id, title, blocks);
  }

  function buildCustom(doc, ctx, cv) {
    const sections = [];
    asArray(cv.profile.customSections).filter(hasContent).forEach((custom) => {
      const blocks = asArray(custom.records).filter(hasContent).map((record) => {
        const entry = createEntry(doc, ctx, firstText(record.title, record.name),
          ctx.range(record.startDate, record.endDate, record.ongoing), valueText(record.subtitle), 'cv-entry--custom', record.location);
        addRich(entry, doc, '', record.content || record.description);
        addLinks(entry, doc, ctx, record.links);
        return entry;
      });
      const section = makeSection(doc, 'custom-section', firstText(custom.title) || ctx.t('customSections'), blocks, 'cv-section--custom');
      if (section) sections.push(section);
    });
    return sections;
  }

  function buildClosing(doc, ctx, cv) {
    const closing = cv.template && cv.template.closingStatement;
    if (!closing) return null;
    const entry = createEntry(doc, ctx, '', '', '', 'cv-closing');
    addRich(entry, doc, '', closing.statement || ctx.t('defaultStatement'));
    addInlineMeta(entry, doc, [
      { label: ctx.t('place'), value: closing.place },
      { label: ctx.t('date'), value: ctx.date(closing.date) }
    ]);
    const signature = safeImage(closing.signature);
    if (signature) {
      const frame = node(doc, 'div', 'cv-signature');
      const image = node(doc, 'img', 'cv-signature__image');
      image.setAttribute('src', signature);
      image.setAttribute('alt', ctx.t('signatureImage'));
      image.setAttribute('draggable', 'false');
      frame.appendChild(image);
      const personal = cv.profile.personalInformation || {};
      const name = [personal.firstName, personal.lastName].map(valueText).filter(Boolean).join(' ');
      frame.appendChild(node(doc, 'div', 'cv-signature__caption', ctx.t('signatureName') + (name ? ': ' + name : '')));
      entryBodyTarget(entry).appendChild(frame);
    }
    return makeSection(doc, 'closing-statement', ctx.t('closingStatement'), [entry], 'cv-section--closing');
  }

  function orderedSections(preference) {
    const valid = new Set(SECTIONS.map((item) => item[0]));
    const structure = asArray(preference.profileStructure);
    const listed = new Set();
    const disabled = new Set();
    const sorted = structure.map((item, index) => {
      const raw = typeof item === 'string' ? item : item && item.section;
      const id = SECTION_ALIASES[raw] || raw;
      return {
        id: id,
        enabled: typeof item === 'object' ? item.enabled !== false : true,
        order: item && typeof item === 'object' && Number.isFinite(Number(item.order)) ? Number(item.order) : index
      };
    }).filter((item) => valid.has(item.id)).sort((a, b) => a.order - b.order);
    const result = [];
    sorted.forEach((item) => {
      listed.add(item.id);
      if (item.enabled && !result.includes(item.id)) result.push(item.id);
      if (!item.enabled) disabled.add(item.id);
    });
    SECTIONS.forEach((item) => {
      if (!listed.has(item[0]) && !disabled.has(item[0])) result.push(item[0]);
    });
    return result;
  }

  function splitContainers(element) {
    const containers = Array.from(element.querySelectorAll('[data-cv-split]'));
    if (element.hasAttribute && element.hasAttribute('data-cv-split')) containers.unshift(element);
    return containers;
  }

  function prepareSplitItems(block) {
    const items = [];
    splitContainers(block).forEach((container, index) => {
      const key = container.getAttribute('data-cv-split-key') || 'split-' + index;
      container.setAttribute('data-cv-split-key', key);
      Array.from(container.childNodes).forEach((child) => {
        if (child.nodeType === 3 && !(child.nodeValue || '').trim()) return;
        if (container.classList.contains('cv-rich') && child.nodeType === 1 && /^(UL|OL)$/.test(child.tagName)) {
          Array.from(child.children).forEach((listItem) => {
            const list = child.cloneNode(false);
            list.appendChild(listItem.cloneNode(true));
            items.push({ key: key, node: list });
          });
        } else {
          items.push({ key: key, node: child.cloneNode(true) });
        }
      });
    });
    return items;
  }

  function splitTarget(item) {
    if (item.nodeType !== 1) return item;
    if (/^(UL|OL)$/.test(item.tagName) && item.children.length === 1) return item.firstElementChild;
    if (item.tagName === 'TR') {
      return Array.from(item.cells || []).sort((a, b) => b.textContent.length - a.textContent.length)[0] || item;
    }
    return item;
  }

  function targetPath(item, target) {
    const path = [];
    let current = target;
    while (current && current !== item) {
      const parent = current.parentNode;
      if (!parent) break;
      path.unshift(Array.from(parent.childNodes).indexOf(current));
      current = parent;
    }
    return current === item ? path : [];
  }

  function resolvePath(item, path) {
    return path.reduce((current, index) => current && current.childNodes[index], item);
  }

  function divideItem(item) {
    const target = splitTarget(item);
    const text = target && target.textContent ? target.textContent : '';
    if (text.trim().length < 2) return null;
    const middle = Math.floor(text.length / 2);
    let splitAt = middle;
    const before = text.lastIndexOf(' ', middle);
    const after = text.indexOf(' ', middle);
    if (before > 0 || after > 0) {
      splitAt = before > 0 && (after < 0 || middle - before <= after - middle) ? before : after;
    }
    if (splitAt <= 0 || splitAt >= text.length - 1) splitAt = Math.max(1, Math.min(text.length - 1, middle));
    const firstTextValue = text.slice(0, splitAt).trim();
    const secondTextValue = text.slice(splitAt).trim();
    if (!firstTextValue || !secondTextValue) return null;
    const path = targetPath(item, target);
    const first = item.cloneNode(true);
    const second = item.cloneNode(true);
    const firstTarget = resolvePath(first, path);
    const secondTarget = resolvePath(second, path);
    if (!firstTarget || !secondTarget) return null;
    firstTarget.textContent = firstTextValue;
    secondTarget.textContent = secondTextValue;
    return [first, second];
  }

  function regionFits(region) {
    if (!region) return false;
    const bottom = region.getBoundingClientRect().bottom;
    const childrenFit = Array.from(region.children).every((child) => child.getBoundingClientRect().bottom <= bottom + 1);
    return childrenFit && region.scrollHeight <= region.clientHeight + 1;
  }

  function createPaginator(ensurePage, regionName, ctx) {
    let pageIndex = -1;
    let region = null;
    let section = null;
    let body = null;
    let sourceSection = null;

    function newPage() {
      pageIndex += 1;
      region = ensurePage(pageIndex).regions[regionName];
      section = null;
      body = null;
      sourceSection = null;
    }

    function appendSectionShell(source, continued) {
      sourceSection = source;
      section = source.cloneNode(true);
      const sourceBody = section.querySelector('.cv-section__body');
      Array.from(sourceBody.children).forEach((child) => child.remove());
      body = sourceBody;
      if (continued) {
        const title = section.querySelector('.cv-section__title');
        if (title) {
          const badge = node(section.ownerDocument, 'span', 'cv-section__continuation', ' (' + ctx.t('continued') + ')');
          title.appendChild(badge);
        }
      }
      region.appendChild(section);
    }

    function startContinuation(continued) {
      const source = sourceSection;
      newPage();
      appendSectionShell(source, continued);
    }

    /* Try fitting header + at least the first split item on the current page before breaking */
    function canSplitInCurrentRegion(sourceBlock) {
      const queue = prepareSplitItems(sourceBlock);
      if (queue.length < 2) return false;
      const probe = sourceBlock.cloneNode(true);
      splitContainers(probe).forEach((c) => { c.replaceChildren(); });
      const firstContainer = splitContainers(probe).find((c) => c.getAttribute('data-cv-split-key') === queue[0].key);
      if (!firstContainer) return false;
      firstContainer.appendChild(queue[0].node.cloneNode(true));
      body.appendChild(probe);
      const fits = regionFits(region);
      probe.remove();
      return fits;
    }

    function fragmentBlock(sourceBlock) {
      const doc = sourceBlock.ownerDocument;
      const queue = prepareSplitItems(sourceBlock);
      let fragmentNumber = 0;
      let shell = null;
      let itemsInShell = 0;

      function newShell() {
        shell = sourceBlock.cloneNode(true);
        shell.classList.add('cv-block--fragment');
        if (fragmentNumber) shell.classList.add('cv-block--continued');
        splitContainers(shell).forEach((container) => { container.replaceChildren(); });
        body.appendChild(shell);
        itemsInShell = 0;
      }

      newShell();
      let guard = 0;
      while (queue.length) {
        guard += 1;
        if (guard > 20000) throw new Error('Unable to paginate CV content.');
        const item = queue[0];
        const container = splitContainers(shell).find((candidate) => candidate.getAttribute('data-cv-split-key') === item.key);
        if (!container) {
          queue.shift();
          continue;
        }
        container.appendChild(item.node);
        if (regionFits(region)) {
          queue.shift();
          itemsInShell += 1;
          continue;
        }
        container.removeChild(item.node);
        if (itemsInShell > 0) {
          fragmentNumber += 1;
          startContinuation(true);
          newShell();
          continue;
        }
        const halves = divideItem(item.node);
        if (halves) {
          queue.shift();
          queue.unshift({ key: item.key, node: halves[0] }, { key: item.key, node: halves[1] });
          continue;
        }
        if (fragmentNumber < 1000) {
          shell.remove();
          fragmentNumber += 1;
          startContinuation(true);
          newShell();
          if (!regionFits(region)) {
            shell.classList.add('cv-block--emergency');
            shell.appendChild(node(doc, 'p', 'cv-rich', item.node.textContent));
            queue.shift();
          }
        } else {
          throw new Error('Unable to fit a CV block on an A4 page.');
        }
      }
      if (!itemsInShell && !shell.textContent.trim()) shell.remove();
    }

    return {
      addSection: function (source) {
        if (!source) return;
        const sourceBody = source.querySelector('.cv-section__body');
        const blocks = Array.from(sourceBody.children);
        if (!blocks.length) return;
        if (!region) newPage();
        appendSectionShell(source, false);
        if (!regionFits(region)) {
          section.remove();
          newPage();
          appendSectionShell(source, false);
        }
        let index = 0;
        let guard = 0;
        while (index < blocks.length) {
          guard += 1;
          if (guard > 20000) throw new Error('Unable to paginate CV sections.');
          const block = blocks[index].cloneNode(true);
          body.appendChild(block);
          if (regionFits(region)) {
            index += 1;
            continue;
          }
          block.remove();
          if (canSplitInCurrentRegion(blocks[index])) {
            fragmentBlock(blocks[index]);
            index += 1;
            continue;
          }
          if (body.children.length) {
            startContinuation(true);
            continue;
          }
          if (region.children.length > 1 || region.firstElementChild !== section) {
            section.remove();
            newPage();
            appendSectionShell(source, false);
            continue;
          }
          fragmentBlock(blocks[index]);
          index += 1;
        }
        if (body && !body.children.length && section) section.remove();
      }
    };
  }

  function makeBrand(doc, ctx) {
    const brand = node(doc, 'span', 'cv-brand');
    const mark = node(doc, 'span', 'cv-brand-mark', 'OP');
    brand.appendChild(mark);
    brand.appendChild(doc.createTextNode(ctx.t('appName')));
    brand.setAttribute('aria-label', ctx.t('appName'));
    return brand;
  }

  function createPageFactory(doc, ctx, cv, stage) {
    const template = cv.template || {};
    const allowedColors = ['none', 'dark-blue', 'light-blue', 'dark-green', 'light-green', 'dark-purple', 'light-purple'];
    const templateName = normaliseTemplateName(template.templateName);
    const color = allowedColors.includes(template.color) ? template.color : 'none';
    const fontSize = ['small', 'medium', 'large'].includes(template.fontSize) ? template.fontSize : 'medium';
    const personal = cv.profile.personalInformation || {};
    const fullName = [personal.firstName, personal.lastName].map(valueText).filter(Boolean).join(' ');
    const pages = [];

    function create(index) {
      const page = node(doc, 'section', [
        'cv-page', templateName, 'cv-color-' + color, 'cv-font-' + fontSize,
        index === 0 ? 'cv-page--first' : 'cv-page--continuation'
      ].join(' '));
      page.setAttribute('lang', ctx.language);
      page.setAttribute('data-template', templateName);
      page.setAttribute('data-color', color);
      page.setAttribute('data-font-size', fontSize);
      page.setAttribute('data-page-index', String(index));
      const decoration = node(doc, 'div', 'cv-page__decoration');
      decoration.setAttribute('aria-hidden', 'true');
      page.appendChild(decoration);
      const running = node(doc, 'header', 'cv-running-header');
      running.appendChild(node(doc, 'span', 'cv-running-header__name', fullName));
      page.appendChild(running);
      const regions = {};
      if (templateName === 'sidebar') {
        const sidebar = node(doc, 'div', 'cv-page__sidebar');
        sidebar.setAttribute('aria-hidden', 'true');
        page.appendChild(sidebar);
        const side = node(doc, 'aside', 'cv-flow cv-flow--side');
        side.setAttribute('data-cv-region', 'side');
        page.appendChild(side);
        regions.side = side;
      }
      const main = node(doc, 'main', 'cv-flow cv-flow--main');
      main.setAttribute('data-cv-region', 'main');
      page.appendChild(main);
      regions.main = main;
      const footer = node(doc, 'footer', 'cv-page__footer');
      page.appendChild(footer);
      stage.appendChild(page);
      const record = { element: page, regions: regions };
      pages.push(record);
      return record;
    }

    return {
      pages: pages,
      ensure: function (index) {
        while (pages.length <= index) create(pages.length);
        return pages[index];
      }
    };
  }

  function updateFurniture(doc, ctx, cv, pages) {
    const template = cv.template || {};
    const logo = ['first', 'all', 'none'].includes(template.displayLogo) ? template.displayLogo : 'first';
    const showNumber = template.displayPageNumber === true || template.displayPageNumber === 'true';
    pages.forEach((record, index) => {
      const page = record.element;
      page.setAttribute('data-page-index', String(index));
      page.setAttribute('aria-label', ctx.t('page') + ' ' + (index + 1) + ' / ' + pages.length);
      const footer = page.querySelector('.cv-page__footer');
      footer.replaceChildren();
      if (logo === 'all' || (logo === 'first' && index === 0)) footer.appendChild(makeBrand(doc, ctx));
      else footer.appendChild(node(doc, 'span', 'cv-page__footer-spacer'));
      if (showNumber) footer.appendChild(node(doc, 'span', 'cv-page-number', ctx.t('page') + ' ' + (index + 1) + ' / ' + pages.length));
    });
  }

  function normaliseTemplateName(value) {
    const aliases = { 'cv-formal': 'classic', 'cv-semi-formal': 'sidebar', 'cv-3': 'modern', 'cv-4': 'timeline' };
    const template = aliases[value] || value;
    return ['classic', 'sidebar', 'modern', 'timeline'].includes(template) ? template : 'classic';
  }

  function normaliseCv(cv) {
    const source = cv && cv.cv && cv.cv.profile ? cv.cv : cv;
    if (!source || !source.profile) return null;
    const normalised = global.FolioModel && typeof global.FolioModel.normalize === 'function'
      ? global.FolioModel.normalize(source)
      : { ...source, profile: source.profile, template: { ...(source.template || {}) } };
    normalised.template = { ...(normalised.template || {}), templateName: normaliseTemplateName(normalised.template && normalised.template.templateName) };
    return normalised;
  }

  async function render(input, container, language) {
    if (!container || typeof container.appendChild !== 'function') throw new TypeError('A valid CV container is required.');
    container.replaceChildren();
    const cv = normaliseCv(input);
    if (!cv) return [];
    const ctx = makeContext(cv, language);
    const doc = container.ownerDocument || document;
    if (doc.fonts && doc.fonts.ready) {
      try { await doc.fonts.ready; } catch (error) { /* System fonts remain available. */ }
    }
    const stage = node(doc, 'div', 'cv-render-measure');
    stage.setAttribute('aria-hidden', 'true');
    (doc.body || doc.documentElement).appendChild(stage);

    try {
      const factory = createPageFactory(doc, ctx, cv, stage);
      const paginators = {
        main: createPaginator(factory.ensure, 'main', ctx),
        side: createPaginator(factory.ensure, 'side', ctx)
      };
      const preference = cv.profile.preference || {};
      /* Sidebar (cv-semi-formal) puts personal details + contact in left sidebar, and ALL other sections in main right column */
      orderedSections(preference).forEach((id) => {
        const sectionDefinition = SECTIONS.find((item) => item[0] === id);
        if (!sectionDefinition) return;
        const key = sectionDefinition[1];
        let sections = [];
        if (id === 'personal-information') sections = buildPersonal(doc, ctx, cv);
        else if (id === 'work-experience') sections = [buildWork(doc, ctx, cv)];
        else if (id === 'education-training') sections = [buildEducation(doc, ctx, cv)];
        else if (id === 'language') sections = [buildLanguages(doc, ctx, cv)];
        else if (id === 'profile-skills') sections = [buildSkills(doc, ctx, cv)];
        else if (id === 'driving-licence') sections = [buildDriving(doc, ctx, cv)];
        else if (id === 'custom-section') sections = buildCustom(doc, ctx, cv);
        else sections = [buildStandard(doc, ctx, cv, id, key)];
        const regionName = cv.template.templateName === 'sidebar' && id === 'personal-information' ? 'side' : 'main';
        sections.filter(Boolean).forEach((section) => {
          section.setAttribute('lang', ctx.language);
          paginators[regionName].addSection(section);
        });
      });
      const closing = buildClosing(doc, ctx, cv);
      if (closing) {
        closing.setAttribute('lang', ctx.language);
        paginators.main.addSection(closing);
      }

      let populated = factory.pages.filter((record) => Object.values(record.regions).some((region) => region.querySelector('.cv-section__body .cv-block')));
      if (!populated.length) {
        factory.ensure(0);
        populated = factory.pages.slice(0, 1);
      }
      const images = [];
      populated.forEach((record) => record.element.querySelectorAll('img').forEach((image) => images.push(image)));
      await Promise.all(images.map((image) => {
        if (image.complete) return typeof image.decode === 'function' ? image.decode().catch(() => {}) : Promise.resolve();
        return new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', resolve, { once: true });
        });
      }));
      updateFurniture(doc, ctx, cv, populated);
      const result = populated.map((record) => record.element);
      result.forEach((page) => container.appendChild(page));
      return result;
    } finally {
      stage.remove();
    }
  }

  global.FolioCVRenderer = { render: render };
})(window);
