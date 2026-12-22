/* OpenPass CV internationalisation: English, Spanish and Portuguese. */
(function (global) {
  'use strict';
  const dictionaries = {
    en: {
      appName: 'OpenPass CV', tagline: 'Free, private & effortless European CV studio.', library: 'Library', newCv: 'New CV', createCv: 'Create your CV', importJson: 'Import JSON', exportJson: 'Export JSON', loadSample: 'Load sample', search: 'Search CVs', emptyLibrary: 'Your CV library is ready', emptyLibraryText: 'Pick any Europass-compatible template above, start from scratch, or load the interactive sample.', edit: 'Edit', design: 'Design', preview: 'Preview', downloadPdf: 'Download PDF', printPdf: 'Print / vector PDF', save: 'Save', saved: 'Saved', saving: 'Saving…', duplicate: 'Duplicate', delete: 'Delete', open: 'Open', backToLibrary: 'Back to Library', confirmDelete: 'Delete this CV permanently?', untitled: 'Untitled CV', lastEdited: 'Last edited', created: 'Created', language: 'Language', english: 'English', spanish: 'Spanish', portuguese: 'Portuguese', personalInformation: 'Personal information', workExperience: 'Work experience', education: 'Education and training', languages: 'Language skills', skills: 'Skills', additional: 'Additional information', addSection: 'Add section', add: 'Add', cancel: 'Cancel', close: 'Close', remove: 'Remove', required: 'Required', optional: 'Optional', name: 'Name', cvName: 'CV name', noCvs: 'No CVs found', offlineReady: 'Offline-ready · Stored locally', showPreview: 'Show preview', hidePreview: 'Hide preview', options: 'Customise layout, Europass templates, palette & typography', template: 'Template', colour: 'Colour theme', textSize: 'Text size', small: 'Small', medium: 'Medium', large: 'Large', logoDisplay: 'OpenPass CV footer badge', everyPage: 'Every page', firstPage: 'First page only', no: 'No', yes: 'Yes', pageNumbers: 'Page numbers', closingStatement: 'Closing statement', statement: 'Statement', place: 'Place', date: 'Date', signature: 'Signature', uploadSignature: 'Upload signature', removeSignature: 'Remove signature', defaultColour: 'Default Gray', blue: 'Dark Blue', lightBlue: 'Light Blue', green: 'Dark Green', lightGreen: 'Light Green', purple: 'Dark Purple', lightPurple: 'Light Purple', formal: 'Formal', semiFormal: 'Sidebar', template3: 'Modern', template4: 'Editorial', importError: 'The selected file is not a valid OpenPass / Europass JSON document.', importSuccess: 'CV imported successfully.', storageError: 'Local storage is unavailable. Export your CV to keep a backup.', sampleName: 'Sample — Product Designer', more: 'More', actions: 'Actions', updatedNow: 'Updated just now',
      ossNotice: 'Open-Source Project (MIT) · Free & Offline Europass-Compatible CV Studio',
      ossPrivate: 'No account · 100% on-device',
      heroTitle: 'Build Europass-grade CVs without accounts or friction.',
      heroDesc: 'Free, open-source alternative preserving all 4 official Europass layouts, A4 pagination, and JSON compatibility—running 100% privately in your browser.',
      startWith: 'Start with',
      zoomFit: 'Fit',
      pagesCount: 'pages',
      jsonStudio: 'JSON / AI Studio',
      downloadJsonFormat: 'Download JSON format',
      exportJsonNoImages: 'Export JSON (no images)',
      exportJsonWithImages: 'Export JSON (with images)',
      jsonStudioTitle: 'JSON Format & Batch CV Studio',
      jsonStudioDesc: 'Download the clean JSON schema so any AI agent can generate tailored CV variations, and configure how your profile photo is preserved on import.',
      jsonFormatTitle: '1. JSON Format & Clean AI Export',
      jsonFormatHint: 'Includes every CV field, valid template/color enums, and zero base64 image bloat.',
      photoRetentionTitle: '2. Keep Photo on JSON Import (Mass Production)',
      keepPhotoLabel: 'Keep / apply saved photo on JSON import (regardless of JSON image)',
      keepPhotoHint: 'Ideal for bulk CV generation: keeps your saved photo even when the imported JSON has profilePicture: null or another image.',
      savedMasterPhoto: 'Saved photo',
      noSavedPhoto: 'No saved photo yet',
      uploadMasterPhoto: 'Choose photo',
      useCurrentPhoto: 'Use current CV photo',
      clearMasterPhoto: 'Remove saved photo',
      importBatchJson: 'Import JSON(s) to Library',
      importIntoCurrent: 'Load JSON into this CV',
      jsonFormatDownloaded: 'JSON format template downloaded.',
      masterPhotoSaved: 'Saved photo updated.',
      batchImported: 'CVs imported successfully.'
    },
    es: {
      appName: 'OpenPass CV', tagline: 'Estudio CV europeo, gratuito y privado.', library: 'Biblioteca', newCv: 'Nuevo CV', createCv: 'Crea tu CV', importJson: 'Importar JSON', exportJson: 'Exportar JSON', loadSample: 'Cargar ejemplo', search: 'Buscar CV', emptyLibrary: 'Tu biblioteca de CVs está lista', emptyLibraryText: 'Elige una plantilla Europass arriba, crea un CV desde cero o carga el ejemplo interactivo.', edit: 'Editar', design: 'Diseño', preview: 'Vista previa', downloadPdf: 'Descargar PDF', printPdf: 'Imprimir / PDF vectorial', save: 'Guardar', saved: 'Guardado', saving: 'Guardando…', duplicate: 'Duplicar', delete: 'Eliminar', open: 'Abrir', backToLibrary: 'Volver a Biblioteca', confirmDelete: '¿Eliminar este CV permanentemente?', untitled: 'CV sin título', lastEdited: 'Última edición', created: 'Creado', language: 'Idioma', english: 'Inglés', spanish: 'Español', portuguese: 'Portugués', personalInformation: 'Información personal', workExperience: 'Experiencia laboral', education: 'Educación y formación', languages: 'Competencias lingüísticas', skills: 'Competencias', additional: 'Información adicional', addSection: 'Añadir sección', add: 'Añadir', cancel: 'Cancelar', close: 'Cerrar', remove: 'Quitar', required: 'Obligatorio', optional: 'Opcional', name: 'Nombre', cvName: 'Nombre del CV', noCvs: 'No se encontraron CV', offlineReady: 'Funciona offline · Guardado local', showPreview: 'Mostrar vista previa', hidePreview: 'Ocultar vista previa', options: 'Personaliza plantilla Europass, paleta de colores y tipografía', template: 'Plantilla', colour: 'Paleta de color', textSize: 'Tamaño del texto', small: 'Pequeño', medium: 'Mediano', large: 'Grande', logoDisplay: 'Insignia de OpenPass CV al pie', everyPage: 'Todas las páginas', firstPage: 'Solo primera página', no: 'No', yes: 'Sí', pageNumbers: 'Números de página', closingStatement: 'Declaración final', statement: 'Declaración', place: 'Lugar', date: 'Fecha', signature: 'Firma', uploadSignature: 'Subir firma', removeSignature: 'Eliminar firma', defaultColour: 'Gris clásico', blue: 'Azul oscuro', lightBlue: 'Azul claro', green: 'Verde oscuro', lightGreen: 'Verde claro', purple: 'Morado oscuro', lightPurple: 'Morado claro', formal: 'Formal', semiFormal: 'Columna lateral', template3: 'Moderna', template4: 'Editorial', importError: 'El archivo seleccionado no es un documento JSON válido de OpenPass / Europass.', importSuccess: 'CV importado correctamente.', storageError: 'El almacenamiento local no está disponible. Exporta tu CV para conservar una copia.', sampleName: 'Ejemplo — Diseñador de producto', more: 'Más', actions: 'Acciones', updatedNow: 'Actualizado ahora',
      ossNotice: 'Proyecto Open-Source (MIT) · Estudio CV gratuito y offline compatible con Europass',
      ossPrivate: 'Sin cuentas · 100% en tu dispositivo',
      heroTitle: 'Crea CVs idénticos a Europass, gratis y sin registros.',
      heroDesc: 'Alternativa libre y open-source con las 4 plantillas oficiales de Europass, paginación A4 limpia y compatibilidad JSON directamente en tu navegador.',
      startWith: 'Empezar con',
      zoomFit: 'Ajustar',
      pagesCount: 'páginas',
      jsonStudio: 'JSON / Estudio IA',
      downloadJsonFormat: 'Descargar formato JSON',
      exportJsonNoImages: 'Exportar JSON (sin imágenes)',
      exportJsonWithImages: 'Exportar JSON (con imágenes)',
      jsonStudioTitle: 'Formato JSON y Producción Masiva de CV',
      jsonStudioDesc: 'Descarga el esquema JSON limpio para pedir a un agente IA múltiples versiones de tu CV y elige si conservar tu foto al importar.',
      jsonFormatTitle: '1. Formato JSON y Exportación para IA',
      jsonFormatHint: 'Incluye todos los campos del CV, valores válidos de plantillas/colores y cero imágenes base64.',
      photoRetentionTitle: '2. Conservar Foto al Importar JSON (Producción Masiva)',
      keepPhotoLabel: 'Conservar / aplicar foto guardada al importar JSON (sin importar si el JSON trae o no imagen)',
      keepPhotoHint: 'Ideal para generar CVs en masa: mantiene tu fotografía aunque el JSON tenga profilePicture: null u otra imagen.',
      savedMasterPhoto: 'Foto guardada',
      noSavedPhoto: 'Sin foto guardada aún',
      uploadMasterPhoto: 'Elegir foto',
      useCurrentPhoto: 'Usar foto del CV actual',
      clearMasterPhoto: 'Quitar foto guardada',
      importBatchJson: 'Importar JSON(s) a Biblioteca',
      importIntoCurrent: 'Cargar JSON en este CV',
      jsonFormatDownloaded: 'Formato JSON descargado correctamente.',
      masterPhotoSaved: 'Foto guardada actualizada.',
      batchImported: 'CVs importados correctamente.'
    },
    pt: {
      appName: 'OpenPass CV', tagline: 'Estúdio CV europeu, gratuito e privado.', library: 'Biblioteca', newCv: 'Novo CV', createCv: 'Crie o seu CV', importJson: 'Importar JSON', exportJson: 'Exportar JSON', loadSample: 'Carregar exemplo', search: 'Procurar CVs', emptyLibrary: 'A sua biblioteca de CVs está pronta', emptyLibraryText: 'Escolha um modelo Europass acima, comece do zero ou carregue o exemplo interativo.', edit: 'Editar', design: 'Design', preview: 'Pré-visualização', downloadPdf: 'Descarregar PDF', printPdf: 'Imprimir / PDF vetorial', save: 'Guardar', saved: 'Guardado', saving: 'A guardar…', duplicate: 'Duplicar', delete: 'Eliminar', open: 'Abrir', backToLibrary: 'Voltar à Biblioteca', confirmDelete: 'Eliminar este CV permanentemente?', untitled: 'CV sem título', lastEdited: 'Última edição', created: 'Criado', language: 'Idioma', english: 'Inglês', spanish: 'Espanhol', portuguese: 'Português', personalInformation: 'Informações pessoais', workExperience: 'Experiência profissional', education: 'Educação e formação', languages: 'Competências linguísticas', skills: 'Competências', additional: 'Informações adicionais', addSection: 'Adicionar secção', add: 'Adicionar', cancel: 'Cancelar', close: 'Fechar', remove: 'Remover', required: 'Obrigatório', optional: 'Opcional', name: 'Nome', cvName: 'Nome do CV', noCvs: 'Nenhum CV encontrado', offlineReady: 'Funciona offline · Guardado local', showPreview: 'Mostrar pré-visualização', hidePreview: 'Ocultar pré-visualização', options: 'Personalize modelo Europass, paleta de cores e tipografia', template: 'Modelo', colour: 'Paleta de cor', textSize: 'Tamanho do texto', small: 'Pequeno', medium: 'Médio', large: 'Grande', logoDisplay: 'Distintivo OpenPass CV no rodapé', everyPage: 'Todas as páginas', firstPage: 'Apenas primeira página', no: 'Não', yes: 'Sim', pageNumbers: 'Números de página', closingStatement: 'Declaração final', statement: 'Declaração', place: 'Local', date: 'Data', signature: 'Assinatura', uploadSignature: 'Carregar assinatura', removeSignature: 'Remover assinatura', defaultColour: 'Cinza clássico', blue: 'Azul escuro', lightBlue: 'Azul claro', green: 'Verde escuro', lightGreen: 'Verde claro', purple: 'Roxo escuro', lightPurple: 'Roxo claro', formal: 'Formal', semiFormal: 'Coluna lateral', template3: 'Moderno', template4: 'Editorial', importError: 'O ficheiro selecionado não é um documento JSON válido do OpenPass / Europass.', importSuccess: 'CV importado com sucesso.', storageError: 'O armazenamento local não está disponível. Exporte o seu CV para manter uma cópia.', sampleName: 'Exemplo — Designer de produto', more: 'Mais', actions: 'Ações', updatedNow: 'Atualizado agora',
      ossNotice: 'Projeto Open-Source (MIT) · Estúdio CV gratuito e offline compatível com Europass',
      ossPrivate: 'Sem contas · 100% no seu dispositivo',
      heroTitle: 'Crie CVs idênticos ao Europass, grátis e sem registo.',
      heroDesc: 'Alternativa livre e open-source com os 4 modelos oficiais do Europass, paginação A4 otimizada e compatibilidade JSON no seu navegador.',
      startWith: 'Começar com',
      zoomFit: 'Ajustar',
      pagesCount: 'páginas',
      jsonStudio: 'JSON / Estúdio IA',
      downloadJsonFormat: 'Descarregar formato JSON',
      exportJsonNoImages: 'Exportar JSON (sem imagens)',
      exportJsonWithImages: 'Exportar JSON (com imagens)',
      jsonStudioTitle: 'Formato JSON e Produção em Massa de CV',
      jsonStudioDesc: 'Descarregue o esquema JSON limpo para um agente IA gerar várias versões do seu CV e escolha se pretende manter a sua fotografia ao importar.',
      jsonFormatTitle: '1. Formato JSON e Exportação para IA',
      jsonFormatHint: 'Inclui todos os campos do CV, valores válidos de modelos/cores e zero imagens base64.',
      photoRetentionTitle: '2. Manter Fotografia ao Importar JSON (Produção em Massa)',
      keepPhotoLabel: 'Manter / aplicar fotografia guardada ao importar JSON (com ou sem imagem no JSON)',
      keepPhotoHint: 'Ideal para produção em massa: mantém a sua fotografia mesmo que o JSON tenha profilePicture: null ou outra imagem.',
      savedMasterPhoto: 'Fotografia guardada',
      noSavedPhoto: 'Sem fotografia guardada',
      uploadMasterPhoto: 'Escolher foto',
      useCurrentPhoto: 'Usar foto do CV atual',
      clearMasterPhoto: 'Remover foto guardada',
      importBatchJson: 'Importar JSON(s) para Biblioteca',
      importIntoCurrent: 'Carregar JSON neste CV',
      jsonFormatDownloaded: 'Formato JSON descarregado com sucesso.',
      masterPhotoSaved: 'Fotografia guardada atualizada.',
      batchImported: 'CVs importados com sucesso.'
    }
  };

  const cvDictionaries = {
    en: {
      personalInformation: 'Personal information', workExperience: 'Work experience', educationTrainings: 'Education and training', languageSkills: 'Language skills', profileSkills: 'Skills', certifications: 'Certifications', conferenceSeminars: 'Conferences and seminars', creativeWorks: 'Creative works', drivingLicence: 'Driving Licence', hobbiesInterests: 'Hobbies and interests', honoursAwards: 'Honours and awards', memberships: 'Networks and memberships', projects: 'Projects', publications: 'Publications', recommendations: 'Recommendations', socialOrPoliticalActivities: 'Social and political activities', volunteering: 'Volunteering', customSections: 'Additional information', aboutMe: 'About me', contactDetails: 'Contact details', email: 'Email address', phone: 'Phone number', address: 'Address', website: 'Website', portfolio: 'Portfolio', dateOfBirth: 'Date of birth', placeOfBirth: 'Place of birth', nationality: 'Nationality', gender: 'Gender', present: 'Present', page: 'Page', motherTongue: 'Mother tongue(s)', otherLanguages: 'Other language(s)', understanding: 'Understanding', listening: 'Listening', reading: 'Reading', speaking: 'Speaking', spokenInteraction: 'Spoken interaction', spokenProduction: 'Spoken production', writing: 'Writing', languageNote: 'Levels: A1 and A2: Basic user; B1 and B2: Independent user; C1 and C2: Proficient user.', mainActivities: 'Main activities and responsibilities', employer: 'Employer', institution: 'Institution', issuingOrganisation: 'Issuing organisation', awardingInstitution: 'Awarding institution', description: 'Description', location: 'Location', authors: 'Authors', publisher: 'Publisher', reference: 'Reference', role: 'Role', name: 'Name', eqf: 'EQF', finalGrade: 'Final grade', thesis: 'Thesis', credits: 'Credits', learningMode: 'Mode of learning', links: 'Links', closingStatement: 'Declaration', defaultStatement: 'I confirm that the information in this CV is accurate.', signatureName: 'Signed by'
    },
    es: {
      personalInformation: 'Información personal', workExperience: 'Experiencia laboral', educationTrainings: 'Educación y formación', languageSkills: 'Competencias lingüísticas', profileSkills: 'Competencias', certifications: 'Certificaciones', conferenceSeminars: 'Conferencias y seminarios', creativeWorks: 'Trabajos creativos', drivingLicence: 'Permiso de conducción', hobbiesInterests: 'Aficiones e intereses', honoursAwards: 'Premios y distinciones', memberships: 'Redes y membresías', projects: 'Proyectos', publications: 'Publicaciones', recommendations: 'Recomendaciones', socialOrPoliticalActivities: 'Actividades sociales y políticas', volunteering: 'Voluntariado', customSections: 'Información adicional', aboutMe: 'Sobre mí', contactDetails: 'Datos de contacto', email: 'Correo electrónico', phone: 'Teléfono', address: 'Dirección', website: 'Sitio web', portfolio: 'Portfolio', dateOfBirth: 'Fecha de nacimiento', placeOfBirth: 'Lugar de nacimiento', nationality: 'Nacionalidad', gender: 'Género', present: 'Actualidad', page: 'Página', motherTongue: 'Lengua(s) materna(s)', otherLanguages: 'Otro(s) idioma(s)', understanding: 'Comprensión', listening: 'Comprensión auditiva', reading: 'Comprensión lectora', speaking: 'Expresión oral', spokenInteraction: 'Interacción oral', spokenProduction: 'Producción oral', writing: 'Expresión escrita', languageNote: 'Niveles: A1 y A2: usuario básico; B1 y B2: usuario independiente; C1 y C2: usuario competente.', mainActivities: 'Principales actividades y responsabilidades', employer: 'Empresa', institution: 'Institución', issuingOrganisation: 'Organismo emisor', awardingInstitution: 'Institución otorgante', description: 'Descripción', location: 'Ubicación', authors: 'Autores', publisher: 'Editorial', reference: 'Referencia', role: 'Cargo', name: 'Nombre', eqf: 'EQF', finalGrade: 'Calificación final', thesis: 'Tesis', credits: 'Créditos', learningMode: 'Modalidad de aprendizaje', links: 'Enlaces', closingStatement: 'Declaración', defaultStatement: 'Confirmo que la información incluida en este CV es correcta.', signatureName: 'Firmado por'
    },
    pt: {
      personalInformation: 'Informações pessoais', workExperience: 'Experiência profissional', educationTrainings: 'Educação e formação', languageSkills: 'Competências linguísticas', profileSkills: 'Competências', certifications: 'Certificações', conferenceSeminars: 'Conferências e seminários', creativeWorks: 'Trabalhos criativos', drivingLicence: 'Carta de condução', hobbiesInterests: 'Passatempos e interesses', honoursAwards: 'Prémios e distinções', memberships: 'Redes e associações', projects: 'Projetos', publications: 'Publicações', recommendations: 'Recomendações', socialOrPoliticalActivities: 'Atividades sociais e políticas', volunteering: 'Voluntariado', customSections: 'Informações adicionais', aboutMe: 'Sobre mim', contactDetails: 'Dados de contacto', email: 'Endereço de email', phone: 'Número de telefone', address: 'Endereço', website: 'Website', portfolio: 'Portfolio', dateOfBirth: 'Data de nascimento', placeOfBirth: 'Local de nascimento', nationality: 'Nacionalidade', gender: 'Género', present: 'Presente', page: 'Página', motherTongue: 'Língua(s) materna(s)', otherLanguages: 'Outra(s) língua(s)', understanding: 'Compreensão', listening: 'Compreensão oral', reading: 'Leitura', speaking: 'Expressão oral', spokenInteraction: 'Interação oral', spokenProduction: 'Produção oral', writing: 'Escrita', languageNote: 'Níveis: A1 e A2: utilizador básico; B1 e B2: utilizador independente; C1 e C2: utilizador proficiente.', mainActivities: 'Principais atividades e responsabilidades', employer: 'Empregador', institution: 'Instituição', issuingOrganisation: 'Organização emissora', awardingInstitution: 'Instituição responsável pela atribuição', description: 'Descrição', location: 'Localização', authors: 'Autores', publisher: 'Editora', reference: 'Referência', role: 'Função', name: 'Nome', eqf: 'EQF', finalGrade: 'Classificação final', thesis: 'Tese', credits: 'Créditos', learningMode: 'Modalidade de aprendizagem', links: 'Ligações', closingStatement: 'Declaração', defaultStatement: 'Confirmo que as informações incluídas neste CV estão corretas.', signatureName: 'Assinado por'
    }
  };

  const monthNames = {
    en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    es: ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],
    pt: ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']
  };
  function language(lang) { return dictionaries[lang] ? lang : 'en'; }
  function register(bundle) { for (const lang of Object.keys(bundle || {})) Object.assign(dictionaries[language(lang)], bundle[lang]); }
  function registerCv(bundle) { for (const lang of Object.keys(bundle || {})) Object.assign(cvDictionaries[language(lang)], bundle[lang]); }
  function t(lang, key) { return cvDictionaries[language(lang)][key] ?? cvDictionaries.en[key] ?? key; }
  function ui(lang, key) { return dictionaries[language(lang)][key] ?? dictionaries.en[key] ?? key; }
  function formatDate(value, lang, format) {
    if (!value) return '';
    const match = String(value).match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/);
    if (!match) return String(value);
    const year = match[1], month = match[2] ? Number(match[2]) : null, day = match[3] ? Number(match[3]) : null;
    const current = language(lang);
    if (format === 'd MMM yyyy' && month) return `${day ? day + ' ' : ''}${monthNames[current][month - 1]} ${year}`;
    if (!month) return year;
    if (!day) return `${String(month).padStart(2, '0')}/${year}`;
    switch (format) {
      case 'd/M/yyyy': return `${day}/${month}/${year}`;
      case 'd/M/yy': return `${day}/${month}/${year.slice(-2)}`;
      case 'MM/dd/yyyy': return `${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}/${year}`;
      case 'yyyy/MM/dd': return `${year}/${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}`;
      default: return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
    }
  }
  function dateRange(start, end, ongoing, lang, format) {
    const from = formatDate(start, lang, format);
    const to = ongoing ? t(lang, 'present') : formatDate(end, lang, format);
    return [from, to].filter(Boolean).join(' — ');
  }
  function locale(lang) { return ({ en: 'en-GB', es: 'es-ES', pt: 'pt-PT' })[language(lang)]; }
  global.FolioI18n = { t, ui, register, registerCv, formatDate, dateRange, locale, language };
})(window);
