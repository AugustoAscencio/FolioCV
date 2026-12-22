/* OpenPass CV section editor. Local-only, dependency-free and compatible with file://. */
(function (global) {
  'use strict';

  FolioI18n.register({
    en: {
      cvSections: 'CV sections', editorHint: 'Changes save automatically and update the A4 preview in real time.', documentSettings: 'Document settings', dateFormat: 'Date format', addSection: 'Add section', removeSection: 'Hide section', removeSectionHint: 'Hide this section from the CV. Its content is kept if you add it again.', confirmRemoveSection: 'Hide this section? Its content will be kept.', addEntry: 'Add entry', noEntries: 'No entries yet. Add one when you are ready.', entry: 'Entry', moveUp: 'Move up', moveDown: 'Move down', deleteEntry: 'Delete entry', confirmRemoveEntry: 'Delete this entry?', firstName: 'First name(s)', lastName: 'Last name(s)', professionalTitle: 'Professional title', aboutMe: 'About me', richHint: 'Use blank lines for paragraphs. Toolbar or • / - creates bullets, **bold**, *italic*.', photo: 'Profile photograph', uploadPhoto: 'Choose photograph', removePhoto: 'Remove photograph', photoHint: 'PNG, JPEG or WebP · max. 2 MiB', photoError: 'Choose a PNG, JPEG or WebP image smaller than 2 MiB.', dateOfBirth: 'Date of birth', placeOfBirth: 'Place of birth', city: 'City', country: 'Country', gender: 'Gender', selectOption: 'Select an option', male: 'Male', female: 'Female', other: 'Other', doNotIndicate: 'Do not indicate', nationalities: 'Nationality', nationality: 'Nationality', legalDocuments: 'Passport and ID', documentType: 'Document type', documentNumber: 'Document number', validUntil: 'Valid until', idDocument: 'ID', passport: 'Passport', residencePermit: 'Residence permit', workPermits: 'Work permits', workPermitCountry: 'Country where you can work', contactDetails: 'Contact details', emailAddresses: 'Email addresses', email: 'Email address', phoneNumbers: 'Phone numbers', phoneType: 'Phone type', home: 'Home', work: 'Work', mobile: 'Mobile', phonePrefix: 'Country code', phoneNumber: 'Phone number', websites: 'Websites', website: 'Website', socialMedia: 'Social media', provider: 'Provider', username: 'Username', instantMessaging: 'Instant messaging', addresses: 'Addresses', addressType: 'Address type', addressLine1: 'Address line 1', addressLine2: 'Address line 2', postalCode: 'Postal code', startDate: 'Start date', endDate: 'End date', ongoing: 'Ongoing', dateHint: 'Use YYYY, YYYY-MM or YYYY-MM-DD.', occupation: 'Occupation or position held', employer: 'Employer', mainActivities: 'Main activities and responsibilities', moreDetails: 'More details', department: 'Department', businessSector: 'Business or sector', organisationEmail: 'Organisation email', organisationWebsite: 'Organisation website', organisationAddress: 'Organisation address', qualification: 'Title of qualification/credential awarded', organisationName: 'Organisation providing education and training', studyFields: 'Field(s) of study', studyFieldsHint: 'Separate multiple fields with commas.', eqf: 'EQF level', finalGrade: 'Final grade', thesis: 'Thesis', nationalClassification: 'National classification / NQF level', learningMode: 'Mode of learning', workBased: 'Work based', projectBased: 'Project based', presential: 'Presential', online: 'Online', hybrid: 'Hybrid', blended: 'Blended', researchLab: 'Research-Lab based', typeOfCredits: 'Type of credits', numberOfCredits: 'Number of credits', description: 'Description', links: 'Links', linksHint: 'Add one URL per line.', title: 'Title', institution: 'Issuing organisation', awardingInstitution: 'Awarding institution', date: 'Date', location: 'Location', role: 'Role', organisation: 'Organisation', name: 'Name', year: 'Year', doi: 'URL / DOI', reference: 'Reference', authors: 'Authors', journalConference: 'Journal or conference', volumeIssuePages: 'Volume, issue and pages', publisher: 'Publisher', recommendation: 'Recommendation', motherTongue: 'Mother tongue', otherLanguages: 'Other language(s)', language: 'Language', listening: 'Listening', reading: 'Reading', spokenInteraction: 'Spoken interaction', spokenProduction: 'Spoken production', writing: 'Writing', showLanguageGuidance: 'Show the CEFR level explanation in the CV', ungroupedSkills: 'Skills', skillGroups: 'Skill categories', addSkillGroup: 'Add category', groupName: 'Category name', skillPlaceholder: 'Type a skill and press Enter', addSkill: 'Add skill', licenceCategories: 'Licence categories', otherLicence: 'Additional driving licence information', customSections: 'Custom sections', addCustomSection: 'Add custom section', sectionTitle: 'Section title', customRecords: 'Entries', content: 'Content', requiredField: 'This field is required.', invalidEmail: 'Enter a valid email address.', invalidUrl: 'Enter a valid URL beginning with http:// or https://.', invalidDate: 'Use a valid date in YYYY, YYYY-MM or YYYY-MM-DD format.', boldBtn: 'Bold', italicBtn: 'Italic', bulletBtn: 'Bullet list', keepPhotoInline: 'Keep this photo when importing JSON (batch mode)'
    },
    es: {
      cvSections: 'Secciones del CV', editorHint: 'Los cambios se guardan automáticamente y actualizan la vista previa A4 al instante.', documentSettings: 'Ajustes del documento', dateFormat: 'Formato de fecha', addSection: 'Añadir sección', removeSection: 'Ocultar sección', removeSectionHint: 'Oculta esta sección del CV. Su contenido se conserva si vuelves a añadirla.', confirmRemoveSection: '¿Ocultar esta sección? Su contenido se conservará.', addEntry: 'Añadir entrada', noEntries: 'Todavía no hay entradas. Añade una cuando quieras.', entry: 'Entrada', moveUp: 'Subir', moveDown: 'Bajar', deleteEntry: 'Eliminar entrada', confirmRemoveEntry: '¿Eliminar esta entrada?', firstName: 'Nombre(s)', lastName: 'Apellido(s)', professionalTitle: 'Titulación profesional', aboutMe: 'Sobre mí', richHint: 'Separa párrafos con líneas en blanco. Usa la barra o • / - para viñetas, **negrita**, *cursiva*.', photo: 'Fotografía de perfil', uploadPhoto: 'Elegir fotografía', removePhoto: 'Eliminar fotografía', photoHint: 'PNG, JPEG o WebP · máx. 2 MiB', photoError: 'Elige una imagen PNG, JPEG o WebP de menos de 2 MiB.', dateOfBirth: 'Fecha de nacimiento', placeOfBirth: 'Lugar de nacimiento', city: 'Ciudad', country: 'País', gender: 'Género', selectOption: 'Selecciona una opción', male: 'Hombre', female: 'Mujer', other: 'Otro', doNotIndicate: 'Prefiero no indicarlo', nationalities: 'Nacionalidad', nationality: 'Nacionalidad', legalDocuments: 'Pasaporte e identificación', documentType: 'Tipo de documento', documentNumber: 'Número de documento', validUntil: 'Válido hasta', idDocument: 'Documento de identidad', passport: 'Pasaporte', residencePermit: 'Permiso de residencia', workPermits: 'Permisos de trabajo', workPermitCountry: 'País donde puedes trabajar', contactDetails: 'Datos de contacto', emailAddresses: 'Correos electrónicos', email: 'Correo electrónico', phoneNumbers: 'Números de teléfono', phoneType: 'Tipo de teléfono', home: 'Casa', work: 'Trabajo', mobile: 'Móvil', phonePrefix: 'Prefijo del país', phoneNumber: 'Número de teléfono', websites: 'Sitios web', website: 'Sitio web', socialMedia: 'Redes sociales', provider: 'Proveedor', username: 'Nombre de usuario', instantMessaging: 'Mensajería instantánea', addresses: 'Direcciones', addressType: 'Tipo de dirección', addressLine1: 'Dirección, línea 1', addressLine2: 'Dirección, línea 2', postalCode: 'Código postal', startDate: 'Fecha de inicio', endDate: 'Fecha de fin', ongoing: 'En curso', dateHint: 'Usa AAAA, AAAA-MM o AAAA-MM-DD.', occupation: 'Puesto u ocupación', employer: 'Empresa', mainActivities: 'Principales actividades y responsabilidades', moreDetails: 'Más detalles', department: 'Departamento', businessSector: 'Actividad o sector', organisationEmail: 'Correo de la organización', organisationWebsite: 'Sitio web de la organización', organisationAddress: 'Dirección de la organización', qualification: 'Título o credencial obtenida', organisationName: 'Organización que imparte la formación', studyFields: 'Campo(s) de estudio', studyFieldsHint: 'Separa varios campos con comas.', eqf: 'Nivel EQF', finalGrade: 'Calificación final', thesis: 'Tesis', nationalClassification: 'Clasificación nacional / Nivel NQF', learningMode: 'Modalidad de aprendizaje', workBased: 'Basada en el trabajo', projectBased: 'Basada en proyectos', presential: 'Presencial', online: 'En línea', hybrid: 'Híbrida', blended: 'Semipresencial', researchLab: 'Investigación en laboratorio', typeOfCredits: 'Tipo de créditos', numberOfCredits: 'Número de créditos', description: 'Descripción', links: 'Enlaces', linksHint: 'Añade una URL por línea.', title: 'Título', institution: 'Organismo emisor', awardingInstitution: 'Institución otorgante', date: 'Fecha', location: 'Ubicación', role: 'Cargo', organisation: 'Organización', name: 'Nombre', year: 'Año', doi: 'URL / DOI', reference: 'Referencia', authors: 'Autores', journalConference: 'Revista o congreso', volumeIssuePages: 'Volumen, número y páginas', publisher: 'Editorial', recommendation: 'Recomendación', motherTongue: 'Lengua materna', otherLanguages: 'Otro(s) idioma(s)', language: 'Idioma', listening: 'Comprensión auditiva', reading: 'Comprensión lectora', spokenInteraction: 'Interacción oral', spokenProduction: 'Producción oral', writing: 'Expresión escrita', showLanguageGuidance: 'Mostrar la explicación de los niveles MCER en el CV', ungroupedSkills: 'Competencias', skillGroups: 'Categorías de competencias', addSkillGroup: 'Añadir categoría', groupName: 'Nombre de la categoría', skillPlaceholder: 'Escribe una competencia y pulsa Intro', addSkill: 'Añadir competencia', licenceCategories: 'Categorías del permiso', otherLicence: 'Información adicional sobre el permiso', customSections: 'Secciones personalizadas', addCustomSection: 'Añadir sección personalizada', sectionTitle: 'Título de la sección', customRecords: 'Entradas', content: 'Contenido', requiredField: 'Este campo es obligatorio.', invalidEmail: 'Introduce un correo electrónico válido.', invalidUrl: 'Introduce una URL válida que empiece por http:// o https://.', invalidDate: 'Usa una fecha válida con formato AAAA, AAAA-MM o AAAA-MM-DD.', boldBtn: 'Negrita', italicBtn: 'Cursiva', bulletBtn: 'Lista con viñetas', keepPhotoInline: 'Conservar esta foto al importar JSON (producción masiva)'
    },
    pt: {
      cvSections: 'Secções do CV', editorHint: 'As alterações são guardadas automaticamente e apresentadas na pré-visualização A4.', documentSettings: 'Definições do documento', dateFormat: 'Formato da data', addSection: 'Adicionar secção', removeSection: 'Ocultar secção', removeSectionHint: 'Oculta esta secção do CV. O conteúdo é mantido se voltar a adicioná-la.', confirmRemoveSection: 'Ocultar esta secção? O conteúdo será mantido.', addEntry: 'Adicionar entrada', noEntries: 'Ainda não existem entradas. Adicione uma quando estiver pronto.', entry: 'Entrada', moveUp: 'Mover para cima', moveDown: 'Mover para baixo', deleteEntry: 'Eliminar entrada', confirmRemoveEntry: 'Eliminar esta entrada?', firstName: 'Nome(s)', lastName: 'Apelido(s)', professionalTitle: 'Título profissional', aboutMe: 'Sobre mim', richHint: 'Use linhas em branco para parágrafos. Barra ou • / - cria listas, **negrito**, *itálico*.', photo: 'Fotografia de perfil', uploadPhoto: 'Escolher fotografia', removePhoto: 'Remover fotografia', photoHint: 'PNG, JPEG ou WebP · máx. 2 MiB', photoError: 'Escolha uma imagem PNG, JPEG ou WebP com menos de 2 MiB.', dateOfBirth: 'Data de nascimento', placeOfBirth: 'Local de nascimento', city: 'Cidade', country: 'País', gender: 'Género', selectOption: 'Selecione uma opção', male: 'Masculino', female: 'Feminino', other: 'Outro', doNotIndicate: 'Prefiro não indicar', nationalities: 'Nacionalidade', nationality: 'Nacionalidade', legalDocuments: 'Passaporte e identificação', documentType: 'Tipo de documento', documentNumber: 'Número do documento', validUntil: 'Válido até', idDocument: 'Documento de identificação', passport: 'Passaporte', residencePermit: 'Autorização de residência', workPermits: 'Autorizações de trabalho', workPermitCountry: 'País onde pode trabalhar', contactDetails: 'Dados de contacto', emailAddresses: 'Endereços de email', email: 'Endereço de email', phoneNumbers: 'Números de telefone', phoneType: 'Tipo de telefone', home: 'Casa', work: 'Trabalho', mobile: 'Telemóvel', phonePrefix: 'Indicativo do país', phoneNumber: 'Número de telefone', websites: 'Websites', website: 'Website', socialMedia: 'Redes sociais', provider: 'Fornecedor', username: 'Nome de utilizador', instantMessaging: 'Mensagens instantâneas', addresses: 'Moradas', addressType: 'Tipo de morada', addressLine1: 'Morada, linha 1', addressLine2: 'Morada, linha 2', postalCode: 'Código postal', startDate: 'Data de início', endDate: 'Data de fim', ongoing: 'Em curso', dateHint: 'Use AAAA, AAAA-MM ou AAAA-MM-DD.', occupation: 'Ocupação ou cargo', employer: 'Empregador', mainActivities: 'Principais atividades e responsabilidades', moreDetails: 'Mais detalhes', department: 'Departamento', businessSector: 'Atividade ou setor', organisationEmail: 'Email da organização', organisationWebsite: 'Website da organização', organisationAddress: 'Morada da organização', qualification: 'Título da qualificação/credencial obtida', organisationName: 'Organização que proporciona a formação', studyFields: 'Área(s) de estudo', studyFieldsHint: 'Separe várias áreas com vírgulas.', eqf: 'Nível EQF', finalGrade: 'Classificação final', thesis: 'Tese', nationalClassification: 'Classificação nacional / Nível NQF', learningMode: 'Modalidade de aprendizagem', workBased: 'Baseada no trabalho', projectBased: 'Baseada em projetos', presential: 'Presencial', online: 'Online', hybrid: 'Híbrida', blended: 'Mista', researchLab: 'Investigação em laboratório', typeOfCredits: 'Tipo de créditos', numberOfCredits: 'Número de créditos', description: 'Descrição', links: 'Ligações', linksHint: 'Adicione um URL por linha.', title: 'Título', institution: 'Organização emissora', awardingInstitution: 'Instituição responsável pela atribuição', date: 'Data', location: 'Localização', role: 'Função', organisation: 'Organização', name: 'Nome', year: 'Ano', doi: 'URL / DOI', reference: 'Referência', authors: 'Autores', journalConference: 'Revista ou conferência', volumeIssuePages: 'Volume, número e páginas', publisher: 'Editora', recommendation: 'Recomendação', motherTongue: 'Língua materna', otherLanguages: 'Outra(s) língua(s)', language: 'Língua', listening: 'Compreensão oral', reading: 'Leitura', spokenInteraction: 'Interação oral', spokenProduction: 'Produção oral', writing: 'Escrita', showLanguageGuidance: 'Mostrar a explicação dos níveis QECR no CV', ungroupedSkills: 'Competências', skillGroups: 'Categorias de competências', addSkillGroup: 'Adicionar categoria', groupName: 'Nome da categoria', skillPlaceholder: 'Escreva uma competência e prima Enter', addSkill: 'Adicionar competência', licenceCategories: 'Categorias da carta', otherLicence: 'Informação adicional sobre a carta', customSections: 'Secções personalizadas', addCustomSection: 'Adicionar secção personalizada', sectionTitle: 'Título da secção', customRecords: 'Entradas', content: 'Conteúdo', requiredField: 'Este campo é obrigatório.', invalidEmail: 'Introduza um endereço de email válido.', invalidUrl: 'Introduza um URL válido começado por http:// ou https://.', invalidDate: 'Use uma data válida no formato AAAA, AAAA-MM ou AAAA-MM-DD.', boldBtn: 'Negrito', italicBtn: 'Itálico', bulletBtn: 'Lista com marcadores', keepPhotoInline: 'Manter esta fotografia ao importar JSON (produção em massa)'
    }
  });

  const SECTION_TITLES = {
    'personal-information': 'personalInformation', 'work-experience': 'workExperience', 'education-training': 'educationTrainings',
    language: 'languageSkills', 'profile-skills': 'profileSkills', certifications: 'certifications', 'conference-seminar': 'conferenceSeminars',
    'creative-works': 'creativeWorks', 'driving-licence': 'drivingLicence', 'hobbies-interests': 'hobbiesInterests',
    'honour-award': 'honoursAwards', membership: 'memberships', projects: 'projects', publication: 'publications',
    recommendation: 'recommendations', 'social-or-political-activity': 'socialOrPoliticalActivities', volunteering: 'volunteering',
    'custom-section': 'customSections'
  };
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const LICENCES = ['AM', 'A1', 'A2', 'A', 'B1', 'B', 'BE', 'C1', 'C1E', 'C', 'CE', 'D1', 'D1E', 'D', 'DE'];
  const DATE_FORMATS = ['dd/MM/yyyy', 'd MMM yyyy', 'd/M/yyyy', 'd/M/yy', 'MM/dd/yyyy', 'yyyy/MM/dd'];

  const ICONS = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',
    school: '<path d="m3 10 9-6 9 6-9 6-9-6Z"/><path d="M7 13v5c3 2 7 2 10 0v-5M21 10v6"/>',
    language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    spark: '<path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/>',
    certificate: '<circle cx="12" cy="9" r="6"/><path d="m8 14-1 7 5-3 5 3-1-7"/>',
    presentation: '<path d="M3 4h18v12H3zM12 16v5M8 21h8M8 12l3-3 3 2 3-4"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h4a5 5 0 0 0 5-5c0-3-4-5-9-5Z"/><circle cx="7" cy="10" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
    car: '<path d="m5 11 2-5h10l2 5M3 12h18v6H3zM6 18v2M18 18v2"/><circle cx="7" cy="14" r="1"/><circle cx="17" cy="14" r="1"/>',
    heart: '<path d="M20 5c-3-3-7 0-8 2-1-2-5-5-8-2-4 5 8 15 8 15s12-10 8-15Z"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',
    network: '<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-4 7M14 8l4 7M8 18h8"/>',
    project: '<path d="M3 7h7l2-3h9v16H3z"/>',
    book: '<path d="M4 4h6c2 0 2 2 2 2v15s0-2-2-2H4zM20 4h-6c-2 0-2 2-2 2v15s0-2 2-2h6z"/>',
    quote: '<path d="M5 7h6v6H7c0 3 2 4 4 4M15 7h6v6h-4c0 3 2 4 4 4"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-5 2-8 7-8s7 3 7 8M16 4c4 0 5 5 2 7M18 13c3 1 4 4 4 8"/>',
    hand: '<path d="M7 12V5a2 2 0 0 1 4 0v6-8a2 2 0 0 1 4 0v8-6a2 2 0 0 1 4 0v9c0 5-3 7-7 7-3 0-5-2-7-5l-3-4c-1-2 1-4 3-2l2 2Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };

  function esc(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
  }
  function uid() { return FolioModel.uid(); }
  function array(value) { return Array.isArray(value) ? value : []; }
  function text(value) {
    if (value == null || value === false) return '';
    if (typeof value === 'string' || typeof value === 'number') return String(value);
    if (Array.isArray(value)) return value.map(text).filter(Boolean).join(', ');
    if (typeof value === 'object') return text(value.label ?? value.name ?? value.title ?? value.value ?? '');
    return '';
  }
  function getPath(root, path) {
    if (path === '' || path == null) return root;
    return String(path).split('.').reduce((value, key) => value == null ? undefined : value[key], root);
  }
  function setPath(root, path, value) {
    const keys = String(path).split('.');
    let target = root;
    keys.forEach((key, index) => {
      if (index === keys.length - 1) target[key] = value;
      else {
        if (target[key] == null || typeof target[key] !== 'object') target[key] = /^\d+$/.test(keys[index + 1]) ? [] : {};
        target = target[key];
      }
    });
  }
  function joinPath(prefix, key) { return key ? `${prefix}.${key}` : prefix; }
  function safePhoto(value) {
    const source = typeof value === 'object' && value ? text(value.dataUrl || value.data || value.src) : text(value);
    return /^data:image\/(?:png|jpe?g|webp);base64,[a-z\d+/=\s]+$/i.test(source) ? source : '';
  }
  function richToText(value) {
    if (!value) return '';
    const template = document.createElement('template');
    template.innerHTML = String(value);
    template.content.querySelectorAll('script,style,iframe,object,embed').forEach(element => element.remove());
    function read(node) {
      if (node.nodeType === 3) return node.nodeValue || '';
      if (node.nodeType !== 1) return '';
      const tag = node.tagName;
      const content = Array.from(node.childNodes).map(read).join('');
      if (tag === 'BR') return '\n';
      if (tag === 'STRONG' || tag === 'B') return `**${content}**`;
      if (tag === 'EM' || tag === 'I') return `*${content}*`;
      if (tag === 'LI') return `• ${content.trim()}\n`;
      if (/^(P|DIV|UL|OL|BLOCKQUOTE|H[1-6])$/.test(tag)) return `${content.trim()}\n${tag === 'P' || tag === 'DIV' ? '\n' : ''}`;
      return content;
    }
    return Array.from(template.content.childNodes).map(read).join('').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function inlineMarkup(raw) {
    let out = esc(raw);
    out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    return out;
  }
  function textToRich(value) {
    const lines = String(value ?? '').replace(/\r/g, '').split('\n');
    let html = '';
    let paragraph = [];
    let list = [];
    const flushParagraph = () => {
      if (paragraph.length) {
        html += `<p>${paragraph.map(inlineMarkup).join('<br>')}</p>`;
        paragraph = [];
      }
    };
    const flushList = () => {
      if (list.length) {
        html += `<ul>${list.map(item => `<li>${inlineMarkup(item)}</li>`).join('')}</ul>`;
        list = [];
      }
    };
    lines.forEach(line => {
      const bullet = line.match(/^\s*(?:•|-|\*)\s+(.+)$/);
      if (bullet) {
        flushParagraph();
        list.push(bullet[1]);
      } else if (!line.trim()) {
        flushParagraph();
        flushList();
      } else {
        flushList();
        paragraph.push(line);
      }
    });
    flushParagraph();
    flushList();
    return html;
  }
  function labelListText(value) { return array(value).map(item => text(item)).filter(Boolean).join(', '); }
  function linkListText(value) { return array(value).map(item => typeof item === 'string' ? item : text(item.url || item.href || item.label)).filter(Boolean).join('\n'); }

  function baseRecord() { return { id: uid(), title: '', startDate: '', endDate: '', ongoing: false, description: '', links: [], mediaAttachments: [] }; }
  function factory(kind) {
    if (kind === 'email' || kind === 'nationalityString') return '';
    if (kind === 'nationality') return { label: '', value: '' };
    if (kind === 'phone') return { phoneNumberType: 'Mobile', phonePrefix: '', phoneNumber: '' };
    if (kind === 'website') return { url: '' };
    if (kind === 'social') return { provider: '', username: '', url: '' };
    if (kind === 'messenger') return { provider: '', username: '' };
    if (kind === 'address') return { type: 'Home', addressPart1: '', addressPart2: '', postalCode: '', city: '', country: { label: '', value: '' } };
    if (kind === 'legalDocument') return { type: 'ID', number: '', validUntil: '' };
    if (kind === 'workPermit') return { label: '', country: { label: '', value: '' } };
    if (kind === 'work') return { id: uid(), employerDetails: { employer: '', organisationDepartment: '', organisationBusinessSector: '', organisationWebsite: '', organisationContactEmail: '', organisationAddress: { addressPart1: '', addressPart2: '', postalCode: '', city: '', country: { label: '', value: '' } } }, workExperience: { id: uid(), occupation: { label: '', uri: null }, startDate: '', endDate: '', ongoing: false, mainActivities: '', links: [], mediaAttachments: [] } };
    if (kind === 'education') return { ...baseRecord(), qualification: '', organisationName: '', studyFields: [], website: '', eqf: '', city: '', country: { label: '', value: '' }, finalGrade: '', thesis: '', nationalClassification: '', learningMode: '', typeOfCredits: '', numberOfCredits: '', validUntil: '' };
    if (kind === 'nativeLanguage') return { id: uid(), language: { label: '', value: '', languageCategory: 'spoken' }, mediaAttachments: [] };
    if (kind === 'otherLanguage') return { id: uid(), language: { label: '', value: '', languageCategory: 'spoken' }, listening: '', reading: '', spokenInteraction: '', spokenProduction: '', writing: '', mediaAttachments: [] };
    if (kind === 'skillGroup') return { id: uid(), name: '', skills: [] };
    if (kind === 'customSection') return { id: uid(), title: '', records: [] };
    if (kind === 'customRecord') return { ...baseRecord(), location: '', content: '' };
    if (kind === 'certification') return { ...baseRecord(), institution: '', date: '', learningMode: '' };
    if (kind === 'award') return { ...baseRecord(), institution: '', date: '' };
    if (kind === 'publication') return { ...baseRecord(), year: '', doi: '', reference: '', authors: '', journalConference: '', volumeIssuePages: '', publisher: '' };
    if (kind === 'recommendation') return { ...baseRecord(), name: '', role: '', email: '', phone: '' };
    if (kind === 'project') return { ...baseRecord(), role: '', organisation: '' };
    return baseRecord();
  }

  const textField = (key, label, options = {}) => ({ key, label, type: 'text', ...options });
  const richField = (key = 'description', label = 'description') => ({ key, label, type: 'rich', full: true });
  const linksField = { key: 'links', label: 'links', type: 'links', full: true };
  const dateField = (key, label, options = {}) => ({ key, label, type: 'date', ...options });
  const rangeFields = () => [dateField('startDate', 'startDate'), dateField('endDate', 'endDate', { ongoing: true }), { key: 'ongoing', label: 'ongoing', type: 'checkbox' }];
  const STANDARD = {
    certifications: { factory: 'certification', title: ['title', 'institution'], fields: [textField('title', 'title', { required: true }), textField('institution', 'institution'), dateField('date', 'date'), { key: 'learningMode', label: 'learningMode', type: 'select', options: 'learningModes' }, richField(), linksField] },
    conferenceSeminars: { factory: 'conference', title: ['title', 'location'], fields: [textField('title', 'title', { required: true }), textField('location', 'location'), ...rangeFields().filter(field => field.key !== 'ongoing'), richField(), linksField] },
    creativeWorks: { factory: 'creative', title: ['title'], fields: [textField('title', 'title', { required: true }), ...rangeFields(), richField(), linksField] },
    hobbiesInterests: { factory: 'hobby', title: ['title'], fields: [textField('title', 'title', { required: true, full: true }), richField(), linksField] },
    honoursAwards: { factory: 'award', title: ['title', 'institution'], fields: [textField('title', 'title', { required: true }), textField('institution', 'awardingInstitution'), dateField('date', 'date'), richField(), linksField] },
    memberships: { factory: 'membership', title: ['title', 'location'], fields: [textField('title', 'title', { required: true }), textField('location', 'location'), ...rangeFields(), richField(), linksField] },
    projects: { factory: 'project', title: ['title', 'organisation'], fields: [textField('title', 'title', { required: true }), textField('organisation', 'organisation'), textField('role', 'role'), ...rangeFields(), richField(), linksField] },
    publications: { factory: 'publication', title: ['title', 'authors'], fields: [textField('title', 'title', { required: true, full: true }), textField('year', 'year'), textField('doi', 'doi', { validate: 'urlOrDoi', full: true }), textField('authors', 'authors'), textField('journalConference', 'journalConference'), textField('volumeIssuePages', 'volumeIssuePages'), textField('publisher', 'publisher'), textField('reference', 'reference', { full: true }), richField(), linksField] },
    recommendations: { factory: 'recommendation', title: ['name', 'role'], fields: [textField('name', 'name', { required: true }), textField('role', 'role'), textField('email', 'email', { validate: 'email' }), textField('phone', 'phoneNumber'), richField('description', 'recommendation'), linksField] },
    socialOrPoliticalActivities: { factory: 'social', title: ['title', 'location'], fields: [textField('title', 'title', { required: true }), textField('location', 'location'), ...rangeFields(), richField(), linksField] },
    volunteering: { factory: 'volunteering', title: ['title', 'location'], fields: [textField('title', 'title', { required: true }), textField('location', 'location'), ...rangeFields(), richField(), linksField] }
  };

  function create(container, options) {
    let cv = FolioModel.normalize(FolioModel.clone(options.cv));
    let language = FolioI18n.language(options.language || cv.profile.language);
    let activeSection = 'personal-information';
    let fieldId = 0;
    const onChange = typeof options.onChange === 'function' ? options.onChange : () => {};
    const t = key => FolioI18n.ui(language, key);
    const sectionTitle = id => FolioI18n.t(language, SECTION_TITLES[id] || 'customSections');
    const definitions = FolioModel.SECTION_DEFINITIONS;

    function structureEntry(id) { return array(cv.profile.preference.profileStructure).find(item => (typeof item === 'string' ? item : item.section) === id); }
    function isEnabled(definition) {
      const item = structureEntry(definition.id);
      if (item) return typeof item === 'object' ? item.enabled !== false : true;
      if (definition.fixed) return true;
      if (definition.special === 'languages') {
        const skills = cv.profile.languageSkills || {};
        return array(skills.nativeLanguages).some(FolioModel.hasContent) || array(skills.otherLanguages).some(FolioModel.hasContent);
      }
      if (definition.special === 'skills') {
        const skills = cv.profile.profileSkills || {};
        return array(skills.other).some(FolioModel.hasContent) || array(skills.groups).some(FolioModel.hasContent);
      }
      if (definition.special === 'driving') {
        const driving = cv.profile.drivingLicence || {};
        return array(driving.licences).some(FolioModel.hasContent) || FolioModel.hasContent(driving.custom);
      }
      return FolioModel.hasContent(cv.profile[definition.key]);
    }
    function sectionCount(definition) {
      if (definition.fixed) return '';
      if (definition.id === 'work-experience') return array(cv.profile.workExperiences?.solidWorkExperiences).length || '';
      if (definition.special === 'languages') return (array(cv.profile.languageSkills?.nativeLanguages).length + array(cv.profile.languageSkills?.otherLanguages).length) || '';
      if (definition.special === 'skills') return (array(cv.profile.profileSkills?.other).length + array(cv.profile.profileSkills?.groups).length) || '';
      if (definition.special === 'driving') return array(cv.profile.drivingLicence?.licences).length || '';
      const val = cv.profile[definition.key];
      return Array.isArray(val) && val.length ? val.length : '';
    }
    function enabledDefinitions() { return definitions.filter(isEnabled); }
    function emit(sectionId, structural) { onChange(cv, { structural: Boolean(structural), sectionId }); }
    function icon(name) { return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.plus}</svg>`; }

    function optionsMarkup(options, selected, includeEmpty = true) {
      let values = options;
      if (options === 'learningModes') values = [['Work based', 'workBased'], ['Project based', 'projectBased'], ['Presential', 'presential'], ['Online', 'online'], ['Hybrid', 'hybrid'], ['Blended', 'blended'], ['Research-Lab based', 'researchLab']];
      const rows = values.map(option => Array.isArray(option) ? option : [option, option]);
      return `${includeEmpty ? `<option value="">${esc(t('selectOption'))}</option>` : ''}${rows.map(([value, label]) => `<option value="${esc(value)}" ${String(selected ?? '') === String(value) ? 'selected' : ''}>${esc(t(label))}</option>`).join('')}`;
    }

    function field(definition, path, value) {
      const id = `folio-field-${++fieldId}`;
      const type = definition.type || 'text';
      const full = definition.full || type === 'rich' || type === 'links';
      const hint = definition.hint ? t(definition.hint) : type === 'rich' ? t('richHint') : type === 'links' ? t('linksHint') : type === 'date' ? t('dateHint') : definition.hintText || '';
      const errorId = `${id}-error`;
      const hintId = `${id}-hint`;
      const common = `id="${id}" data-path="${esc(path)}" ${definition.required ? 'required aria-required="true"' : ''} ${definition.validate || type === 'date' ? `data-validate="${esc(definition.validate || 'date')}"` : ''} aria-describedby="${hint ? hintId + ' ' : ''}${errorId}"`;
      let control = '';
      if (type === 'select') {
        control = `<select ${common} data-value-type="text">${optionsMarkup(definition.options || [], value, definition.includeEmpty !== false)}</select>`;
      } else if (type === 'checkbox') {
        return `<div class="form-field ${full ? 'full' : ''}"><label class="checkbox-field" for="${id}"><input ${common} type="checkbox" data-value-type="boolean" ${value === true || value === 'true' ? 'checked' : ''} data-rerender="true">${esc(t(definition.label))}</label>${hint ? `<p class="form-hint" id="${hintId}">${esc(hint)}</p>` : ''}<p class="form-error" id="${errorId}" aria-live="polite"></p></div>`;
      } else if (type === 'rich') {
        const toolbar = `<div class="rich-toolbar" role="toolbar" aria-label="Formatting"><button type="button" class="rich-tool-btn" data-format="bold" data-target="${id}" title="${esc(t('boldBtn'))}">B</button><button type="button" class="rich-tool-btn" data-format="italic" data-target="${id}" title="${esc(t('italicBtn'))}"><em>I</em></button><button type="button" class="rich-tool-btn" data-format="bullet" data-target="${id}" title="${esc(t('bulletBtn'))}">• ${esc(t('bulletBtn'))}</button></div>`;
        control = `${toolbar}<textarea ${common} data-value-type="rich" maxlength="10000" placeholder="${esc(definition.placeholder || '')}">${esc(richToText(value))}</textarea>`;
      } else if (type === 'links') {
        control = `<textarea ${common} data-value-type="links" class="links-textarea" maxlength="4000" placeholder="https://example.com">${esc(linkListText(value))}</textarea>`;
      } else {
        let displayValue = value;
        let valueType = 'text';
        if (type === 'labels') { displayValue = labelListText(value); valueType = 'labels'; }
        if (typeof displayValue === 'object' && !Array.isArray(displayValue)) displayValue = text(displayValue);
        const inputType = definition.validate === 'email' ? 'email' : 'text';
        const disabled = definition.disabled ? 'disabled' : '';
        control = `<input ${common} type="${inputType}" data-value-type="${valueType}" value="${esc(displayValue ?? '')}" maxlength="${definition.maxlength || (type === 'links' ? 4000 : 250)}" ${definition.placeholder ? `placeholder="${esc(definition.placeholder)}"` : ''} ${disabled}>`;
      }
      return `<div class="form-field ${full ? 'full' : ''}"><label for="${id}">${esc(t(definition.label))}${definition.required ? '<span class="required" aria-hidden="true">*</span>' : ''}</label>${control}${hint ? `<p class="form-hint" id="${hintId}">${esc(hint)}</p>` : ''}<p class="form-error" id="${errorId}" aria-live="polite"></p></div>`;
    }

    function fieldsMarkup(prefix, definitions, record) {
      return `<div class="form-grid">${definitions.map(definition => {
        const current = getPath(record, definition.key);
        const adjusted = definition.ongoing ? { ...definition, disabled: Boolean(record.ongoing) } : definition;
        return field(adjusted, joinPath(prefix, definition.key), current);
      }).join('')}</div>`;
    }

    function entryTitle(record, index, fallback, titleKeys = ['title', 'name', 'label']) {
      if (typeof record === 'string') return record || `${fallback} ${index + 1}`;
      for (const key of titleKeys) {
        const value = text(getPath(record, key));
        if (value) return value;
      }
      return `${fallback} ${index + 1}`;
    }

    function entryActions(path, index, length) {
      return `<div class="entry-card-actions"><button type="button" class="btn btn-small btn-ghost btn-icon" data-action="move-entry" data-path="${esc(path)}" data-index="${index}" data-direction="-1" title="${esc(t('moveUp'))}" aria-label="${esc(t('moveUp'))}" ${index === 0 ? 'disabled' : ''}>↑</button><button type="button" class="btn btn-small btn-ghost btn-icon" data-action="move-entry" data-path="${esc(path)}" data-index="${index}" data-direction="1" title="${esc(t('moveDown'))}" aria-label="${esc(t('moveDown'))}" ${index === length - 1 ? 'disabled' : ''}>↓</button><button type="button" class="btn btn-small btn-ghost btn-icon danger-action" data-action="delete-entry" data-path="${esc(path)}" data-index="${index}" title="${esc(t('deleteEntry'))}" aria-label="${esc(t('deleteEntry'))}">×</button></div>`;
    }

    function collection(path, records, config) {
      const items = array(records);
      const fallback = t('entry');
      return `${items.length ? items.map((record, index) => {
        const title = config.titleText ? config.titleText(record, index) : entryTitle(record, index, fallback, config.title);
        return `<article class="entry-card"><div class="entry-card-header"><h3>${esc(title)}</h3>${entryActions(path, index, items.length)}</div>${fieldsMarkup(`${path}.${index}`, config.fields, record)}</article>`;
      }).join('') : `<div class="editor-card empty-entries"><p class="form-hint">${esc(t('noEntries'))}</p></div>`}<button type="button" class="btn btn-secondary" data-action="add-entry" data-path="${esc(path)}" data-factory="${esc(config.factory)}">${icon('plus')}${esc(config.addLabel || t('addEntry'))}</button>`;
    }

    function subsection(title, content) { return `<div class="subsection"><h3>${esc(title)}</h3>${content}</div>`; }
    function settingsCard() {
      return `<section class="editor-card"><h2 class="card-title">${esc(t('documentSettings'))}</h2><div class="form-grid">${field({ key: 'language', label: 'language', type: 'select', options: [['en', 'english'], ['es', 'spanish'], ['pt', 'portuguese']], includeEmpty: false }, 'profile.language', cv.profile.language)}${field({ key: 'dateFormat', label: 'dateFormat', type: 'select', options: DATE_FORMATS, includeEmpty: false }, 'profile.preference.dateFormat', cv.profile.preference.dateFormat)}</div></section>`;
    }

    function personalEditor() {
      const root = 'profile.personalInformation';
      const personal = cv.profile.personalInformation;
      const photo = safePhoto(cv.profilePicture || cv.profile.profilePicture);
      let html = settingsCard();
      html += `<section class="editor-card"><div class="photo-field"><div class="photo-preview">${photo ? `<img src="${esc(photo)}" alt="${esc(t('photo'))}">` : '<span aria-hidden="true">◎</span>'}</div><div class="form-field"><span class="form-label">${esc(t('photo'))}</span><div class="button-row"><label class="btn btn-secondary btn-small file-button">${esc(t('uploadPhoto'))}<input id="profile-photo-input" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>${photo ? `<button class="btn btn-small btn-ghost" type="button" data-action="remove-photo">${esc(t('removePhoto'))}</button>` : ''}</div><p class="form-hint">${esc(t('photoHint'))}</p><label class="checkbox-field" style="margin-top:6px"><input type="checkbox" id="editor-keep-photo-toggle">${esc(t('keepPhotoInline'))}</label><p class="form-error" id="photo-error" aria-live="polite"></p></div></div></section>`;
      html += `<section class="editor-card"><div class="form-grid">${field(textField('firstName', 'firstName', { required: true }), `${root}.firstName`, personal.firstName)}${field(textField('lastName', 'lastName', { required: true }), `${root}.lastName`, personal.lastName)}${field(textField('personalMottoLine', 'professionalTitle', { full: true }), `${root}.personalMottoLine`, personal.personalMottoLine)}${field(richField('personalDescription', 'aboutMe'), `${root}.personalDescription`, personal.personalDescription)}${field(dateField('dateOfBirth', 'dateOfBirth'), `${root}.dateOfBirth`, personal.dateOfBirth)}${field({ key: 'sex', label: 'gender', type: 'select', options: [['Male', 'male'], ['Female', 'female'], ['Other', 'other'], ['Do not indicate', 'doNotIndicate']] }, `${root}.sex`, personal.sex)}${field(textField('city', 'city'), `${root}.birthplace.city`, personal.birthplace?.city)}${field(textField('country', 'country'), `${root}.birthplace.country.label`, personal.birthplace?.country?.label)}</div>`;
      html += subsection(t('nationalities'), collection(`${root}.nationalities`, personal.nationalities, { factory: 'nationality', title: ['label'], fields: [textField('label', 'nationality', { full: true })] }));
      html += subsection(t('legalDocuments'), collection(`${root}.legalDocuments`, personal.legalDocuments, { factory: 'legalDocument', title: ['type', 'number'], fields: [{ key: 'type', label: 'documentType', type: 'select', options: [['ID', 'idDocument'], ['Passport', 'passport'], ['Residence permit', 'residencePermit']], includeEmpty: false }, textField('number', 'documentNumber'), dateField('validUntil', 'validUntil')] }));
      html += subsection(t('workPermits'), collection(`${root}.workPermits`, personal.workPermits, { factory: 'workPermit', title: ['label'], fields: [textField('label', 'workPermitCountry', { full: true })] }));
      html += '</section>';
      html += `<section class="editor-card"><h2 class="card-title">${esc(t('contactDetails'))}</h2>`;
      html += subsection(t('emailAddresses'), collection(`${root}.emails`, personal.emails, { factory: 'email', title: [], fields: [textField('', 'email', { validate: 'email', full: true })] }));
      html += subsection(t('phoneNumbers'), collection(`${root}.phones`, personal.phones, { factory: 'phone', title: ['phonePrefix', 'phoneNumber'], fields: [{ key: 'phoneNumberType', label: 'phoneType', type: 'select', options: [['Home', 'home'], ['Work', 'work'], ['Mobile', 'mobile'], ['Other', 'other']], includeEmpty: false }, textField('phonePrefix', 'phonePrefix', { placeholder: '+32' }), textField('phoneNumber', 'phoneNumber', { required: true })] }));
      html += subsection(t('websites'), collection(`${root}.websites`, personal.websites, { factory: 'website', title: ['url'], fields: [textField('url', 'website', { validate: 'url', full: true, placeholder: 'https://example.com' })] }));
      html += subsection(t('socialMedia'), collection(`${root}.socialMediaWebsites`, personal.socialMediaWebsites, { factory: 'social', title: ['provider', 'username'], fields: [textField('provider', 'provider'), textField('username', 'username'), textField('url', 'website', { validate: 'url', full: true, placeholder: 'https://example.com' })] }));
      html += subsection(t('instantMessaging'), collection(`${root}.instantMessengers`, personal.instantMessengers, { factory: 'messenger', title: ['provider', 'username'], fields: [textField('provider', 'provider'), textField('username', 'username')] }));
      html += subsection(t('addresses'), collection(`${root}.addresses`, personal.addresses, { factory: 'address', title: ['addressPart1', 'city'], fields: [{ key: 'type', label: 'addressType', type: 'select', options: [['Home', 'home'], ['Work', 'work'], ['Other', 'other']], includeEmpty: false }, textField('addressPart1', 'addressLine1'), textField('addressPart2', 'addressLine2'), textField('postalCode', 'postalCode'), textField('city', 'city'), textField('country.label', 'country')] }));
      html += '</section>';
      return html;
    }

    function workEditor() {
      const path = 'profile.workExperiences.solidWorkExperiences';
      const records = array(getPath(cv, path));
      const fields = [
        textField('workExperience.occupation.label', 'occupation', { required: true }), textField('employerDetails.employer', 'employer', { required: true }),
        ...rangeFields().map(item => ({ ...item, key: `workExperience.${item.key}` })), richField('workExperience.mainActivities', 'mainActivities'),
        textField('employerDetails.organisationAddress.city', 'city'), textField('employerDetails.organisationAddress.country.label', 'country'),
        textField('employerDetails.organisationDepartment', 'department'), textField('employerDetails.organisationBusinessSector', 'businessSector'),
        textField('employerDetails.organisationContactEmail', 'organisationEmail', { validate: 'email' }), textField('employerDetails.organisationWebsite', 'organisationWebsite', { validate: 'url', placeholder: 'https://example.com' }),
        textField('employerDetails.organisationAddress.addressPart1', 'addressLine1'), textField('employerDetails.organisationAddress.addressPart2', 'addressLine2'), textField('employerDetails.organisationAddress.postalCode', 'postalCode'),
        { ...linksField, key: 'workExperience.links' }
      ];
      const adjusted = records.map((record, index) => {
        const copyFields = fields.map(definition => definition.ongoing ? { ...definition, disabled: Boolean(record.workExperience?.ongoing) } : definition);
        return `<article class="entry-card"><div class="entry-card-header"><h3>${esc(entryTitle(record, index, t('entry'), ['workExperience.occupation.label', 'employerDetails.employer']))}</h3>${entryActions(path, index, records.length)}</div><div class="form-grid">${copyFields.map(definition => field(definition, `${path}.${index}.${definition.key}`, getPath(record, definition.key))).join('')}</div></article>`;
      }).join('');
      return `${adjusted || `<div class="editor-card empty-entries"><p class="form-hint">${esc(t('noEntries'))}</p></div>`}<button type="button" class="btn btn-secondary" data-action="add-entry" data-path="${path}" data-factory="work">${icon('plus')}${esc(t('addEntry'))}</button>`;
    }

    function educationEditor() {
      const fields = [textField('qualification', 'qualification', { required: true }), textField('organisationName', 'organisationName', { required: true }), { key: 'studyFields', label: 'studyFields', type: 'labels', hint: 'studyFieldsHint', full: true }, textField('website', 'website', { validate: 'url', placeholder: 'https://example.com' }), { key: 'eqf', label: 'eqf', type: 'select', options: Array.from({ length: 8 }, (_, index) => `EQF level ${index + 1}`) }, textField('city', 'city'), textField('country.label', 'country'), ...rangeFields(), textField('finalGrade', 'finalGrade'), { key: 'learningMode', label: 'learningMode', type: 'select', options: 'learningModes' }, textField('thesis', 'thesis', { full: true }), textField('nationalClassification', 'nationalClassification'), textField('typeOfCredits', 'typeOfCredits'), textField('numberOfCredits', 'numberOfCredits'), dateField('validUntil', 'validUntil'), richField(), linksField];
      return collection('profile.educationTrainings', cv.profile.educationTrainings, { factory: 'education', title: ['qualification', 'organisationName'], fields });
    }

    function languagesEditor() {
      const nativeFields = [textField('language.label', 'language', { required: true, full: true })];
      const otherFields = [textField('language.label', 'language', { required: true, full: true }), ...['listening', 'reading', 'spokenInteraction', 'spokenProduction', 'writing'].map(key => ({ key, label: key, type: 'select', options: LEVELS }))];
      return `<section class="editor-card">${subsection(t('motherTongue'), collection('profile.languageSkills.nativeLanguages', cv.profile.languageSkills.nativeLanguages, { factory: 'nativeLanguage', title: ['language.label'], fields: nativeFields }))}${subsection(t('otherLanguages'), collection('profile.languageSkills.otherLanguages', cv.profile.languageSkills.otherLanguages, { factory: 'otherLanguage', title: ['language.label'], fields: otherFields }))}<div class="form-grid">${field({ key: 'showGuidanceLevelSentence', label: 'showLanguageGuidance', type: 'checkbox', full: true }, 'profile.languageSkills.showGuidanceLevelSentence', cv.profile.languageSkills.showGuidanceLevelSentence)}</div></section>`;
    }

    function skillTags(path, skills) {
      const id = `folio-field-${++fieldId}`;
      return `<div class="tag-editor"><div class="form-field full"><label for="${id}">${esc(t('addSkill'))}</label><div class="tag-input-row"><input id="${id}" data-skill-input="${esc(path)}" placeholder="${esc(t('skillPlaceholder'))}" maxlength="200"><button type="button" class="btn btn-secondary" data-action="add-skill" data-path="${esc(path)}">${esc(t('addSkill'))}</button></div></div><div class="tag-list">${array(skills).map((skill, index) => `<span class="tag">${esc(text(skill))}<button type="button" data-action="remove-skill" data-path="${esc(path)}" data-index="${index}" aria-label="${esc(t('deleteEntry') + ': ' + text(skill))}">×</button></span>`).join('')}</div></div>`;
    }

    function skillsEditor() {
      const groups = array(cv.profile.profileSkills.groups);
      return `<section class="editor-card"><h2 class="card-title">${esc(t('ungroupedSkills'))}</h2>${skillTags('profile.profileSkills.other', cv.profile.profileSkills.other)}</section><section class="editor-section"><div class="editor-section-title"><h2>${esc(t('skillGroups'))}</h2></div>${groups.map((group, index) => `<article class="entry-card"><div class="entry-card-header"><h3>${esc(text(group.name) || `${t('entry')} ${index + 1}`)}</h3>${entryActions('profile.profileSkills.groups', index, groups.length)}</div><div class="form-grid">${field(textField('name', 'groupName', { required: true, full: true }), `profile.profileSkills.groups.${index}.name`, group.name)}</div>${skillTags(`profile.profileSkills.groups.${index}.skills`, group.skills)}</article>`).join('')}<button type="button" class="btn btn-secondary" data-action="add-entry" data-path="profile.profileSkills.groups" data-factory="skillGroup">${icon('plus')}${esc(t('addSkillGroup'))}</button></section>`;
    }

    function drivingEditor() {
      const selected = array(cv.profile.drivingLicence.licences).map(text);
      return `<section class="editor-card"><h2 class="card-title">${esc(t('licenceCategories'))}</h2><div class="checkbox-row licence-grid">${LICENCES.map(licence => `<label class="checkbox-field"><input type="checkbox" data-licence="${licence}" ${selected.includes(licence) ? 'checked' : ''}>${licence}</label>`).join('')}</div><div class="form-grid" style="margin-top:20px">${field(richField('custom', 'otherLicence'), 'profile.drivingLicence.custom', cv.profile.drivingLicence.custom)}</div></section>`;
    }

    function customEditor() {
      const sections = array(cv.profile.customSections);
      return `${sections.map((section, index) => `<article class="editor-card custom-editor-section"><div class="entry-card-header"><h3>${esc(text(section.title) || `${t('entry')} ${index + 1}`)}</h3>${entryActions('profile.customSections', index, sections.length)}</div><div class="form-grid">${field(textField('title', 'sectionTitle', { required: true, full: true }), `profile.customSections.${index}.title`, section.title)}</div>${subsection(t('customRecords'), collection(`profile.customSections.${index}.records`, section.records, { factory: 'customRecord', title: ['title', 'location'], fields: [textField('title', 'title', { required: true }), textField('location', 'location'), ...rangeFields(), richField('content', 'content'), linksField] }))}</article>`).join('')}<button type="button" class="btn btn-secondary" data-action="add-entry" data-path="profile.customSections" data-factory="customSection">${icon('plus')}${esc(t('addCustomSection'))}</button>`;
    }

    function contentFor(id) {
      if (id === 'personal-information') return personalEditor();
      if (id === 'work-experience') return workEditor();
      if (id === 'education-training') return educationEditor();
      if (id === 'language') return languagesEditor();
      if (id === 'profile-skills') return skillsEditor();
      if (id === 'driving-licence') return drivingEditor();
      if (id === 'custom-section') return customEditor();
      const definition = definitions.find(item => item.id === id);
      const config = definition && STANDARD[definition.key];
      return config ? collection(`profile.${definition.key}`, cv.profile[definition.key], config) : '';
    }

    function renderNav() {
      const enabled = enabledDefinitions();
      const available = definitions.filter(definition => !definition.fixed && !isEnabled(definition));
      const nav = container.querySelector('.editor-nav-list');
      nav.innerHTML = enabled.map(definition => {
        const count = sectionCount(definition);
        return `<li><button type="button" class="editor-nav-item ${definition.id === activeSection ? 'active' : ''}" data-section="${esc(definition.id)}" ${definition.id === activeSection ? 'aria-current="page"' : ''}><span class="editor-nav-icon">${icon(definition.icon)}</span><span>${esc(sectionTitle(definition.id))}</span>${count ? `<span class="editor-nav-count">${count}</span>` : ''}</button></li>`;
      }).join('');
      const add = container.querySelector('.editor-add-section-wrap');
      add.innerHTML = available.length ? `<label class="sr-only" for="add-section-select">${esc(t('addSection'))}</label><select id="add-section-select" class="editor-select editor-add-section"><option value="">${esc(t('addSection'))}…</option>${available.map(definition => `<option value="${esc(definition.id)}">${esc(sectionTitle(definition.id))}</option>`).join('')}</select>` : '';
    }

    function renderContent() {
      if (!isEnabled(definitions.find(item => item.id === activeSection))) activeSection = 'personal-information';
      fieldId = 0;
      const content = container.querySelector('.editor-content');
      const removable = activeSection !== 'personal-information';
      content.innerHTML = `<div class="editor-content-header"><div class="editor-section-title"><h1 tabindex="-1">${esc(sectionTitle(activeSection))}</h1>${removable ? `<button type="button" class="btn btn-small btn-ghost" data-action="remove-section" data-section="${esc(activeSection)}" title="${esc(t('removeSectionHint'))}">${esc(t('removeSection'))}</button>` : ''}</div><p>${esc(t('editorHint'))}</p></div><section class="editor-section" data-editor-section="${esc(activeSection)}">${contentFor(activeSection)}</section>`;
      const keepToggle = content.querySelector('#editor-keep-photo-toggle');
      if (keepToggle && global.FolioStore?.getSetting) {
        global.FolioStore.getSetting('keepPhotoOnImport').then(val => {
          if (keepToggle.isConnected) keepToggle.checked = Boolean(val);
        }).catch(() => {});
      }
    }

    function renderAll() {
      if (!container.querySelector('.editor-layout')) {
        container.innerHTML = `<div class="editor-layout"><aside class="editor-nav"><h2 class="editor-nav-title">${esc(t('cvSections'))}</h2><ul class="editor-nav-list"></ul><div class="editor-add-section-wrap"></div></aside><div class="editor-content"></div></div>`;
      } else {
        container.querySelector('.editor-nav-title').textContent = t('cvSections');
      }
      renderNav();
      renderContent();
    }

    function navigate(sectionId) {
      if (!definitions.some(item => item.id === sectionId)) return;
      activeSection = sectionId;
      if (!isEnabled(definitions.find(item => item.id === sectionId))) {
        const structure = cv.profile.preference.profileStructure;
        structure.push({ section: sectionId, enabled: true, order: structure.length });
        emit(sectionId, true);
      }
      renderAll();
      container.querySelector('.editor-content h1')?.focus({ preventScroll: true });
    }

    function addSection(sectionId) {
      const definition = definitions.find(item => item.id === sectionId && !item.fixed);
      if (!definition) return;
      const structure = cv.profile.preference.profileStructure;
      const existing = structureEntry(sectionId);
      if (existing && typeof existing === 'object') existing.enabled = true;
      else if (!existing) structure.push({ section: sectionId, enabled: true, order: structure.length });
      activeSection = sectionId;
      emit(sectionId, true);
      renderAll();
    }

    function applyFormat(textarea, format) {
      const start = textarea.selectionStart ?? 0;
      const end = textarea.selectionEnd ?? 0;
      const val = textarea.value;
      const selected = val.slice(start, end);
      let replacement = '';
      if (format === 'bold') replacement = `**${selected || 'bold text'}**`;
      else if (format === 'italic') replacement = `*${selected || 'italic text'}*`;
      else if (format === 'bullet') {
        if (selected) {
          replacement = selected.split(/\r?\n/).map(l => l.trim() ? (l.match(/^\s*(?:•|-|\*)\s+/) ? l : `• ${l}`) : l).join('\n');
        } else {
          const prefix = start > 0 && val[start - 1] !== '\n' ? '\n• ' : '• ';
          replacement = prefix;
        }
      }
      textarea.setRangeText(replacement, start, end, 'end');
      textarea.focus();
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function validateInput(input, showError) {
      const rule = input.dataset.validate;
      const value = String(input.value || '').trim();
      let error = '';
      if (input.required && !value && input.type !== 'checkbox') error = t('requiredField');
      if (!error && value && rule === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = t('invalidEmail');
      if (!error && value && (rule === 'url' || rule === 'urlOrDoi')) {
        const isDoi = rule === 'urlOrDoi' && /^(?:doi:\s*)?10\.\d{4,9}\/\S+$/i.test(value);
        try {
          const url = new URL(value);
          if (!isDoi && !['http:', 'https:'].includes(url.protocol)) error = t('invalidUrl');
        } catch (_) { if (!isDoi) error = t('invalidUrl'); }
      }
      if (!error && value && rule === 'date') {
        const match = value.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);
        if (!match || Number(match[2] || 1) > 12 || Number(match[2] || 1) < 1 || Number(match[3] || 1) > 31 || Number(match[3] || 1) < 1) error = t('invalidDate');
        else if (match[3]) {
          const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
          if (date.getUTCFullYear() !== Number(match[1]) || date.getUTCMonth() !== Number(match[2]) - 1 || date.getUTCDate() !== Number(match[3])) error = t('invalidDate');
        }
      }
      const errorElement = document.getElementById(`${input.id}-error`);
      if (showError || input.getAttribute('aria-invalid') === 'true' || !error) {
        input.setAttribute('aria-invalid', error ? 'true' : 'false');
        if (errorElement) errorElement.textContent = error;
      }
      return !error;
    }

    function updateField(input) {
      const path = input.dataset.path;
      if (!path || input.disabled) return;
      let value = input.value;
      if (input.dataset.valueType === 'boolean') value = input.checked;
      else if (input.dataset.valueType === 'rich') value = textToRich(value);
      else if (input.dataset.valueType === 'links') value = String(value).split(/\r?\n/).map(item => item.trim()).filter(Boolean);
      else if (input.dataset.valueType === 'labels') value = String(value).split(',').map(item => item.trim()).filter(Boolean).map(label => ({ label, value: label }));
      setPath(cv, path, value);
      if (path === 'profile.language') language = FolioI18n.language(value);
      const structural = input.dataset.rerender === 'true' || path === 'profile.language';
      emit(activeSection, structural);
      if (structural && container.isConnected) renderAll();
    }

    container.addEventListener('input', event => {
      const input = event.target.closest('[data-path]');
      if (!input || input.matches('select,[type="checkbox"],[type="radio"],[type="file"]')) return;
      updateField(input);
      if (input.dataset.validate) validateInput(input, false);
    });
    container.addEventListener('change', event => {
      const input = event.target.closest('[data-path]');
      if (input && (input.matches('select') || input.matches('[type="checkbox"],[type="radio"]'))) {
        updateField(input);
        if (input.dataset.validate) validateInput(input, true);
      }
      if (event.target.id === 'add-section-select' && event.target.value) addSection(event.target.value);
      if (event.target.matches('[data-licence]')) {
        cv.profile.drivingLicence.licences = Array.from(container.querySelectorAll('[data-licence]:checked')).map(input => input.dataset.licence);
        emit(activeSection, false);
      }
      if (event.target.id === 'editor-keep-photo-toggle') {
        const checked = event.target.checked;
        global.dispatchEvent(new CustomEvent('openpass:keep-photo-changed', {
          detail: { keep: checked, photo: safePhoto(cv.profilePicture || cv.profile.profilePicture) || null }
        }));
      }
      if (event.target.id === 'profile-photo-input') {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const error = container.querySelector('#photo-error');
        if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 2097152) {
          if (error) error.textContent = t('photoError');
          event.target.value = '';
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          cv.profilePicture = reader.result;
          cv.profile.profilePicture = reader.result;
          global.dispatchEvent(new CustomEvent('openpass:photo-uploaded', { detail: { photo: reader.result } }));
          emit(activeSection, true);
          if (container.isConnected) renderContent();
        };
        reader.onerror = () => { if (error) error.textContent = t('photoError'); };
        reader.readAsDataURL(file);
      }
    });
    container.addEventListener('focusout', event => {
      if (event.target.matches('[data-validate],[required]')) validateInput(event.target, true);
    });
    container.addEventListener('keydown', event => {
      if (event.key === 'Enter' && event.target.matches('[data-skill-input]')) {
        event.preventDefault();
        const path = event.target.dataset.skillInput;
        container.querySelector(`[data-action="add-skill"][data-path="${CSS.escape(path)}"]`)?.click();
      }
    });
    container.addEventListener('click', event => {
      const fmtBtn = event.target.closest('[data-format][data-target]');
      if (fmtBtn) {
        const ta = document.getElementById(fmtBtn.dataset.target);
        if (ta) applyFormat(ta, fmtBtn.dataset.format);
        return;
      }
      const sectionButton = event.target.closest('[data-section].editor-nav-item');
      if (sectionButton) { navigate(sectionButton.dataset.section); return; }
      const button = event.target.closest('[data-action]');
      if (!button) return;
      const action = button.dataset.action;
      const path = button.dataset.path;
      if (action === 'remove-section') {
        if (!global.confirm(t('confirmRemoveSection'))) return;
        const item = structureEntry(button.dataset.section);
        if (item && typeof item === 'object') item.enabled = false;
        else cv.profile.preference.profileStructure.push({ section: button.dataset.section, enabled: false, order: cv.profile.preference.profileStructure.length });
        activeSection = 'personal-information';
        emit(button.dataset.section, true);
        renderAll();
        return;
      }
      if (action === 'remove-photo') {
        cv.profilePicture = null;
        cv.profile.profilePicture = null;
        emit(activeSection, true);
        renderContent();
        return;
      }
      if (action === 'add-entry') {
        let records = getPath(cv, path);
        if (!Array.isArray(records)) { records = []; setPath(cv, path, records); }
        records.push(factory(button.dataset.factory));
        emit(activeSection, true);
        renderAll();
        return;
      }
      if (action === 'delete-entry') {
        if (!global.confirm(t('confirmRemoveEntry'))) return;
        const records = getPath(cv, path);
        if (Array.isArray(records)) records.splice(Number(button.dataset.index), 1);
        emit(activeSection, true);
        renderAll();
        return;
      }
      if (action === 'move-entry') {
        const records = getPath(cv, path);
        const from = Number(button.dataset.index);
        const to = from + Number(button.dataset.direction);
        if (Array.isArray(records) && to >= 0 && to < records.length) {
          const [record] = records.splice(from, 1);
          records.splice(to, 0, record);
          emit(activeSection, true);
          renderContent();
        }
        return;
      }
      if (action === 'add-skill') {
        const input = container.querySelector(`[data-skill-input="${CSS.escape(path)}"]`);
        const value = input ? input.value.trim() : '';
        if (!value) { input?.focus(); return; }
        let skills = getPath(cv, path);
        if (!Array.isArray(skills)) { skills = []; setPath(cv, path, skills); }
        if (!skills.some(skill => text(skill).toLowerCase() === value.toLowerCase())) skills.push({ label: value, type: path.endsWith('.skills') ? 'escoSkill' : 'digitalSkill' });
        emit(activeSection, true);
        renderAll();
        container.querySelector(`[data-skill-input="${CSS.escape(path)}"]`)?.focus();
        return;
      }
      if (action === 'remove-skill') {
        const skills = getPath(cv, path);
        if (Array.isArray(skills)) skills.splice(Number(button.dataset.index), 1);
        emit(activeSection, true);
        renderAll();
      }
    });

    renderAll();
    return {
      render(nextCv, nextLanguage) {
        if (nextCv) cv = FolioModel.normalize(FolioModel.clone(nextCv));
        if (nextLanguage) language = FolioI18n.language(nextLanguage);
        if (!enabledDefinitions().some(item => item.id === activeSection)) activeSection = 'personal-information';
        renderAll();
      },
      getCv() { return cv; },
      navigate
    };
  }

  global.FolioEditor = { create };
})(window);
