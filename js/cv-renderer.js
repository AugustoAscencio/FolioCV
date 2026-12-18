/* FolioCV production renderer: local, dependency-free and paginated. */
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
      appName: 'FolioCV', continued: 'continued', otherSkills: 'Other skills', language: 'Language',
      cefr: 'Common European Framework of Reference for Languages (CEFR)', date: 'Date', year: 'Year',
      place: 'Place', signature: 'Signature', profilePhoto: 'Profile photograph', signatureImage: 'Signature image',
      socialMedia: 'Social media', instantMessenger: 'Instant messenger', legalDocuments: 'Identity documents',
      workPermits: 'Work permits', studyFields: 'Field of study', nationalClassification: 'National classification',
      validUntil: 'Valid until', journalConference: 'Journal or conference', volumeIssuePages: 'Volume, issue and pages',
      doi: 'DOI', organisation: 'Organisation', organisationDepartment: 'Department',
      organisationBusinessSector: 'Business sector', organisationEmail: 'Organisation email', publication: 'Publication',
      male: 'Male', female: 'Female', otherGender: 'Other', doNotIndicate: 'Do not indicate',
      home: 'Home', work: 'Work', mobile: 'Mobile', otherContact: 'Other'
    },
    es: {
      appName: 'FolioCV', continued: 'continuación', otherSkills: 'Otras competencias', language: 'Idioma',
      cefr: 'Marco común europeo de referencia para las lenguas (MCER)', date: 'Fecha', year: 'Año',
      place: 'Lugar', signature: 'Firma', profilePhoto: 'Fotografía de perfil', signatureImage: 'Imagen de la firma',
      socialMedia: 'Redes sociales', instantMessenger: 'Mensajería instantánea', legalDocuments: 'Documentos de identidad',
      workPermits: 'Permisos de trabajo', studyFields: 'Campo de estudio', nationalClassification: 'Clasificación nacional',
      validUntil: 'Válido hasta', journalConference: 'Revista o congreso', volumeIssuePages: 'Volumen, número y páginas',
      doi: 'DOI', organisation: 'Organización', organisationDepartment: 'Departamento',
      organisationBusinessSector: 'Sector de actividad', organisationEmail: 'Correo de la organización', publication: 'Publicación',
      male: 'Hombre', female: 'Mujer', otherGender: 'Otro', doNotIndicate: 'Prefiero no indicarlo',
      home: 'Casa', work: 'Trabajo', mobile: 'Móvil', otherContact: 'Otro'
    },
    pt: {
      appName: 'FolioCV', continued: 'continuação', otherSkills: 'Outras competências', language: 'Língua',
      cefr: 'Quadro Europeu Comum de Referência para as Línguas (QECR)', date: 'Data', year: 'Ano',
      place: 'Local', signature: 'Assinatura', profilePhoto: 'Fotografia de perfil', signatureImage: 'Imagem da assinatura',
      socialMedia: 'Redes sociais', instantMessenger: 'Mensagens instantâneas', legalDocuments: 'Documentos de identidade',
      workPermits: 'Autorizações de trabalho', studyFields: 'Área de estudo', nationalClassification: 'Classificação nacional',
      validUntil: 'Válido até', journalConference: 'Revista ou conferência', volumeIssuePages: 'Volume, número e páginas',
      doi: 'DOI', organisation: 'Organização', organisationDepartment: 'Departamento',
      organisationBusinessSector: 'Setor de atividade', organisationEmail: 'Email da organização', publication: 'Publicação',
      male: 'Masculino', female: 'Feminino', otherGender: 'Outro', doNotIndicate: 'Prefiro não indicar',
      home: 'Casa', work: 'Trabalho', mobile: 'Telemóvel', otherContact: 'Outro'
    }
  };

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

  function createEntry(doc, title, date, subtitle, className) {
    const entry = node(doc, 'article', 'cv-entry cv-block' + (className ? ' ' + className : ''));
    if (title || date) {
      const header = node(doc, 'header', 'cv-entry__header');
      const heading = node(doc, 'div', 'cv-entry__heading');
      if (title) heading.appendChild(node(doc, 'h3', 'cv-entry__title', title));
      header.appendChild(heading);
      if (date) header.appendChild(node(doc, 'div', 'cv-entry__date', date));
      entry.appendChild(header);
    }
    if (subtitle) entry.appendChild(node(doc, 'div', 'cv-entry__subtitle', subtitle));
    return entry;
  }

  function metaList(entry, doc, className) {
    let list = Array.from(entry.children).find((child) => child.classList.contains('cv-meta-list'));
    if (!list) {
      list = markSplit(node(doc, 'div', 'cv-meta-list' + (className ? ' ' + className : '')));
      entry.appendChild(list);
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
    entry.appendChild(detail);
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
    entry.appendChild(detail);
  }

  function makeSection(doc, id, title, blocks, className) {
    const usable = blocks.filter(Boolean);
    if (!usable.length) return null;
    const section = node(doc, 'section', 'cv-section cv-section--' + id + (className ? ' ' + className : ''));
    section.setAttribute('data-cv-section', id);
    if (title) {
      const header = node(doc, 'header', 'cv-section__header');
      header.appendChild(node(doc, 'h2', 'cv-section__title', title));
      section.appendChild(header);
    }
    const body = node(doc, 'div', 'cv-section__body');
    usable.forEach((block) => body.appendChild(block));
    section.appendChild(body);
    return section;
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

  function buildPersonal(doc, ctx, cv) {
    const personal = cv.profile.personalInformation || {};
    const blocks = [];
    const fullName = [personal.firstName, personal.lastName].map(valueText).filter(Boolean).join(' ');
    const motto = valueText(personal.personalMottoLine);
    const picture = safeImage(cv.profilePicture || cv.profile.profilePicture);
    if (fullName || motto || picture) {
      const hero = node(doc, 'header', 'cv-personal-hero cv-block');
      const text = node(doc, 'div', 'cv-personal-hero__text');
      if (fullName) text.appendChild(node(doc, 'h1', 'cv-personal-hero__name', fullName));
      if (motto) text.appendChild(node(doc, 'p', 'cv-personal-hero__motto', motto));
      hero.appendChild(text);
      if (picture) {
        const frame = node(doc, 'div', 'cv-personal-hero__photo');
        const image = node(doc, 'img', 'cv-personal-hero__image');
        image.setAttribute('src', picture);
        image.setAttribute('alt', ctx.t('profilePhoto'));
        image.setAttribute('draggable', 'false');
        frame.appendChild(image);
        hero.appendChild(frame);
      }
      blocks.push(hero);
    }

    if (hasContent(personal.personalDescription)) {
      const about = createEntry(doc, '', '', '', 'cv-personal-about');
      addRich(about, doc, ctx.t('aboutMe'), personal.personalDescription);
      blocks.push(about);
    }

    const contact = createEntry(doc, '', '', '', 'cv-contact-panel');
    contact.appendChild(node(doc, 'h2', 'cv-contact-panel__title', ctx.t('contactDetails')));
    asArray(personal.emails).forEach((item) => {
      const email = typeof item === 'string' ? item : firstText(item && item.email, item && item.address, item && item.value);
      if (email) addMeta(contact, doc, ctx.t('email'), contactValue(doc, email, 'mailto:' + email));
    });
    asArray(personal.phones).forEach((item) => {
      const phone = typeof item === 'string' ? item : [item && item.phonePrefix, item && item.phoneNumber].map(valueText).filter(Boolean).join(' ');
      const type = item && typeof item === 'object' ? valueText(item.phoneNumberType || item.type) : '';
      const localisedType = translatedOption(type, ctx, { home: 'home', work: 'work', mobile: 'mobile', other: 'otherContact' });
      if (phone) addMeta(contact, doc, ctx.t('phone') + (localisedType ? ' · ' + localisedType : ''), contactValue(doc, phone, 'tel:' + phone.replace(/[^+\d]/g, '')));
    });
    asArray(personal.addresses).forEach((item) => {
      const address = formatAddress(item);
      if (address) addMeta(contact, doc, ctx.t('address'), address);
    });
    asArray(personal.websites).forEach((item) => {
      const url = typeof item === 'string' ? item : firstText(item && item.url, item && item.value);
      if (url) addMeta(contact, doc, ctx.t('website'), linkNode(doc, item, ctx.t('website')));
    });
    asArray(personal.socialMediaWebsites).forEach((item) => {
      const provider = item && typeof item === 'object' ? valueText(item.provider) : '';
      const username = item && typeof item === 'object' ? valueText(item.username) : '';
      const label = [provider, username].filter(Boolean).join(' · ') || valueText(item);
      const url = item && typeof item === 'object' ? item.url : item;
      addMeta(contact, doc, ctx.t('socialMedia'), linkNode(doc, { url: url, label: label }, ctx.t('socialMedia')));
    });
    asArray(personal.instantMessengers).forEach((item) => {
      const label = item && typeof item === 'object'
        ? [valueText(item.provider), valueText(item.username || item.account)].filter(Boolean).join(' · ')
        : valueText(item);
      addMeta(contact, doc, ctx.t('instantMessenger'), label);
    });
    if (personal.dateOfBirth) addMeta(contact, doc, ctx.t('dateOfBirth'), ctx.date(personal.dateOfBirth));
    const birthplace = formatPlace(personal.birthplace);
    if (birthplace) addMeta(contact, doc, ctx.t('placeOfBirth'), birthplace);
    const nationalities = valueText(personal.nationalities);
    if (nationalities) addMeta(contact, doc, ctx.t('nationality'), nationalities);
    if (hasContent(personal.sex)) addMeta(contact, doc, ctx.t('gender'), translatedOption(personal.sex, ctx, { male: 'male', female: 'female', other: 'otherGender', 'do not indicate': 'doNotIndicate' }));
    asArray(personal.legalDocuments).forEach((item) => addMeta(contact, doc, ctx.t('legalDocuments'), legalText(item, ctx)));
    asArray(personal.workPermits).forEach((item) => addMeta(contact, doc, ctx.t('workPermits'), legalText(item, ctx)));
    if (contact.querySelector('.cv-meta')) blocks.push(contact);
    return makeSection(doc, 'personal-information', '', blocks);
  }

  function buildWorkEntry(doc, ctx, record, grouped) {
    const employer = record.employerDetails || {};
    const work = record.workExperience || record;
    const occupation = firstText(work.occupation, work.title, record.title, employer.employer);
    const organisation = valueText(employer.employer || record.employer);
    const department = valueText(employer.organisationDepartment);
    const entry = createEntry(doc, occupation, ctx.range(work.startDate, work.endDate, work.ongoing),
      organisation, grouped ? 'cv-entry--grouped' : 'cv-entry--solid');
    if (department) addMeta(entry, doc, ctx.t('organisationDepartment'), department);
    if (employer.organisationBusinessSector) addMeta(entry, doc, ctx.t('organisationBusinessSector'), employer.organisationBusinessSector);
    const address = formatAddress(employer.organisationAddress || work.location);
    if (address) addMeta(entry, doc, ctx.t('location'), address);
    if (employer.organisationContactEmail) {
      const email = valueText(employer.organisationContactEmail);
      addMeta(entry, doc, ctx.t('organisationEmail'), contactValue(doc, email, 'mailto:' + email));
    }
    addRich(entry, doc, ctx.t('mainActivities'), work.mainActivities || work.description);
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
      const entry = createEntry(doc, firstText(record.qualification, record.title),
        ctx.range(record.startDate, record.endDate, record.ongoing), valueText(record.organisationName), 'cv-entry--education');
      addMeta(entry, doc, ctx.t('studyFields'), valueText(record.studyFields));
      addMeta(entry, doc, ctx.t('location'), [valueText(record.city), valueText(record.country)].filter(Boolean).join(', '));
      addMeta(entry, doc, ctx.t('eqf'), record.eqf);
      addMeta(entry, doc, ctx.t('finalGrade'), record.finalGrade);
      addMeta(entry, doc, ctx.t('thesis'), record.thesis);
      addMeta(entry, doc, ctx.t('nationalClassification'), record.nationalClassification);
      const credits = [valueText(record.numberOfCredits), valueText(record.typeOfCredits)].filter(Boolean).join(' ');
      addMeta(entry, doc, ctx.t('credits'), credits);
      addMeta(entry, doc, ctx.t('validUntil'), ctx.date(record.validUntil));
      addMeta(entry, doc, ctx.t('learningMode'), record.learningMode);
      addRich(entry, doc, ctx.t('description'), record.description);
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
      const entry = createEntry(doc, ctx.t('motherTongue'), '', '', 'cv-language-native');
      const list = markSplit(node(doc, 'div', 'cv-chip-list'));
      native.forEach((language) => list.appendChild(node(doc, 'span', 'cv-chip', language)));
      entry.appendChild(list);
      blocks.push(entry);
    }
    const others = asArray(skills.otherLanguages).filter(hasContent);
    if (others.length) {
      const entry = createEntry(doc, ctx.t('otherLanguages'), '', '', 'cv-language-table-entry');
      const table = node(doc, 'table', 'cv-language-table');
      table.appendChild(node(doc, 'caption', 'cv-table-caption', ctx.t('cefr')));
      const head = node(doc, 'thead');
      const first = node(doc, 'tr');
      const languageHeader = node(doc, 'th', '', ctx.t('language'));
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
      entry.appendChild(table);
      blocks.push(entry);
    }
    if (skills.showGuidanceLevelSentence !== false && others.length) {
      const note = node(doc, 'p', 'cv-language-note cv-block', ctx.t('languageNote'));
      blocks.push(note);
    }
    return makeSection(doc, 'language', ctx.t('languageSkills'), blocks);
  }

  function skillList(doc, skills) {
    const list = markSplit(node(doc, 'div', 'cv-chip-list cv-skills-list'));
    asArray(skills).filter(hasContent).forEach((skill) => {
      list.appendChild(node(doc, 'span', 'cv-chip cv-skill', firstText(skill && skill.label, skill)));
    });
    return list;
  }

  function buildSkills(doc, ctx, cv) {
    const skills = cv.profile.profileSkills || {};
    const blocks = [];
    if (asArray(skills.other).some(hasContent)) {
      const entry = createEntry(doc, ctx.t('otherSkills'), '', '', 'cv-skill-group');
      entry.appendChild(skillList(doc, skills.other));
      blocks.push(entry);
    }
    asArray(skills.groups).filter(hasContent).forEach((group) => {
      const entry = createEntry(doc, firstText(group.name, group.title) || ctx.t('profileSkills'), '', '', 'cv-skill-group');
      entry.appendChild(skillList(doc, group.skills || group.items));
      blocks.push(entry);
    });
    return makeSection(doc, 'profile-skills', ctx.t('profileSkills'), blocks);
  }

  function buildDriving(doc, ctx, cv) {
    const driving = cv.profile.drivingLicence || {};
    const blocks = [];
    const licences = asArray(driving.licences).filter(hasContent);
    if (licences.length) {
      const entry = createEntry(doc, '', '', '', 'cv-driving-licences');
      const list = markSplit(node(doc, 'div', 'cv-chip-list cv-driving-list'));
      licences.forEach((licence) => {
        const label = firstText(licence && licence.category, licence && licence.licence, licence);
        const valid = licence && typeof licence === 'object' ? ctx.date(licence.validUntil || licence.expiryDate) : '';
        list.appendChild(node(doc, 'span', 'cv-chip cv-driving-licence', [label, valid].filter(Boolean).join(' — ')));
      });
      entry.appendChild(list);
      blocks.push(entry);
    }
    if (hasContent(driving.custom)) {
      const custom = createEntry(doc, '', '', '', 'cv-driving-custom');
      addRich(custom, doc, ctx.t('description'), driving.custom);
      blocks.push(custom);
    }
    return makeSection(doc, 'driving-licence', ctx.t('drivingLicence'), blocks);
  }

  function buildStandard(doc, ctx, cv, id, key) {
    const title = ctx.t(key);
    const blocks = asArray(cv.profile[key]).filter(hasContent).map((record) => {
      let recordTitle = firstText(record.title, record.qualification, record.name);
      let subtitle = firstText(record.institution, record.organisationName, record.awardingInstitution,
        record.issuingOrganisation, record.role);
      let date = '';
      if (record.date) date = ctx.date(record.date);
      else if (record.year) date = ctx.date(record.year);
      else date = ctx.range(record.startDate, record.endDate, record.ongoing);
      const entry = createEntry(doc, recordTitle, date, subtitle, 'cv-entry--' + id);

      if (key === 'certifications') {
        addMeta(entry, doc, ctx.t('learningMode'), record.learningMode);
      } else if (key === 'publications') {
        addMeta(entry, doc, ctx.t('authors'), record.authors);
        addMeta(entry, doc, ctx.t('journalConference'), record.journalConference);
        addMeta(entry, doc, ctx.t('volumeIssuePages'), record.volumeIssuePages);
        addMeta(entry, doc, ctx.t('publisher'), record.publisher);
        addMeta(entry, doc, ctx.t('reference'), record.reference);
        addMeta(entry, doc, ctx.t('doi'), record.doi);
      } else if (key === 'recommendations') {
        if (record.email) {
          const email = valueText(record.email);
          addMeta(entry, doc, ctx.t('email'), contactValue(doc, email, 'mailto:' + email));
        }
        if (record.phone) addMeta(entry, doc, ctx.t('phone'), record.phone);
      } else if (key === 'projects') {
        addMeta(entry, doc, ctx.t('role'), record.role);
        addMeta(entry, doc, ctx.t('organisation'), record.organisation || record.institution);
      }

      if (record.location) addMeta(entry, doc, ctx.t('location'), record.location);
      if (record.city || record.country) {
        addMeta(entry, doc, ctx.t('location'), [valueText(record.city), valueText(record.country)].filter(Boolean).join(', '));
      }
      addRich(entry, doc, ctx.t('description'), record.description || record.content);
      addLinks(entry, doc, ctx, record.links, record.doi && /^https?:/i.test(valueText(record.doi)) ? record.doi : null);
      return entry;
    });
    return makeSection(doc, id, title, blocks);
  }

  function buildCustom(doc, ctx, cv) {
    const sections = [];
    asArray(cv.profile.customSections).filter(hasContent).forEach((custom) => {
      const blocks = asArray(custom.records).filter(hasContent).map((record) => {
        const entry = createEntry(doc, firstText(record.title, record.name),
          ctx.range(record.startDate, record.endDate, record.ongoing), valueText(record.subtitle), 'cv-entry--custom');
        if (record.location) addMeta(entry, doc, ctx.t('location'), record.location);
        addRich(entry, doc, ctx.t('description'), record.content || record.description);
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
    const entry = createEntry(doc, '', '', '', 'cv-closing');
    addRich(entry, doc, '', closing.statement || ctx.t('defaultStatement'));
    addMeta(entry, doc, ctx.t('place'), closing.place);
    addMeta(entry, doc, ctx.t('date'), ctx.date(closing.date));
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
      entry.appendChild(frame);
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
      return { id: id, enabled: typeof item === 'object' ? item.enabled !== false : true,
        order: item && typeof item === 'object' && Number.isFinite(Number(item.order)) ? Number(item.order) : index };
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

  function createPaginator(ensurePage, regionName) {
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
          const badge = node(section.ownerDocument, 'span', 'cv-section__continuation', ' (' + title.ownerDocument.defaultView.FolioI18n.t(section.lang || 'en', 'continued') + ')');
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
    const brand = node(doc, 'span', 'cv-brand', ctx.t('appName'));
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
        const sideRunning = node(doc, 'div', 'cv-sidebar__running', fullName);
        page.appendChild(sideRunning);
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
        main: createPaginator(factory.ensure, 'main'),
        side: createPaginator(factory.ensure, 'side')
      };
      const preference = cv.profile.preference || {};
      const sidebarSections = new Set(['personal-information', 'language', 'profile-skills', 'driving-licence', 'hobbies-interests']);
      orderedSections(preference).forEach((id) => {
        const sectionDefinition = SECTIONS.find((item) => item[0] === id);
        if (!sectionDefinition) return;
        const key = sectionDefinition[1];
        let sections = [];
        if (id === 'personal-information') sections = [buildPersonal(doc, ctx, cv)];
        else if (id === 'work-experience') sections = [buildWork(doc, ctx, cv)];
        else if (id === 'education-training') sections = [buildEducation(doc, ctx, cv)];
        else if (id === 'language') sections = [buildLanguages(doc, ctx, cv)];
        else if (id === 'profile-skills') sections = [buildSkills(doc, ctx, cv)];
        else if (id === 'driving-licence') sections = [buildDriving(doc, ctx, cv)];
        else if (id === 'custom-section') sections = buildCustom(doc, ctx, cv);
        else sections = [buildStandard(doc, ctx, cv, id, key)];
        const regionName = cv.template.templateName === 'sidebar' && sidebarSections.has(id) ? 'side' : 'main';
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
