/* FolioCV document model. No network or external dependencies. */
(function (global) {
  'use strict';

  const SECTION_DEFINITIONS = [
    { id: 'personal-information', key: 'personalInformation', title: 'Personal information', singular: 'Personal information', icon: 'user', fixed: true },
    { id: 'work-experience', key: 'workExperiences', title: 'Work experience', singular: 'Work experience', icon: 'briefcase', collection: 'solidWorkExperiences' },
    { id: 'education-training', key: 'educationTrainings', title: 'Education and training', singular: 'Education or training', icon: 'school', multiple: true },
    { id: 'language', key: 'languageSkills', title: 'Language skills', singular: 'Language skills', icon: 'language', special: 'languages' },
    { id: 'profile-skills', key: 'profileSkills', title: 'Skills', singular: 'Skills', icon: 'spark', special: 'skills' },
    { id: 'certifications', key: 'certifications', title: 'Certifications', singular: 'Certification', icon: 'certificate', multiple: true },
    { id: 'conference-seminar', key: 'conferenceSeminars', title: 'Conferences and seminars', singular: 'Conference or seminar', icon: 'presentation', multiple: true },
    { id: 'creative-works', key: 'creativeWorks', title: 'Creative works', singular: 'Creative work', icon: 'palette', multiple: true },
    { id: 'driving-licence', key: 'drivingLicence', title: 'Driving Licence', singular: 'Driving Licence', icon: 'car', special: 'driving' },
    { id: 'hobbies-interests', key: 'hobbiesInterests', title: 'Hobbies and interests', singular: 'Hobby or interest', icon: 'heart', multiple: true },
    { id: 'honour-award', key: 'honoursAwards', title: 'Honours and awards', singular: 'Honour or award', icon: 'award', multiple: true },
    { id: 'membership', key: 'memberships', title: 'Networks and memberships', singular: 'Network or membership', icon: 'network', multiple: true },
    { id: 'projects', key: 'projects', title: 'Projects', singular: 'Project', icon: 'project', multiple: true },
    { id: 'publication', key: 'publications', title: 'Publications', singular: 'Publication', icon: 'book', multiple: true },
    { id: 'recommendation', key: 'recommendations', title: 'Recommendations', singular: 'Recommendation', icon: 'quote', multiple: true },
    { id: 'social-or-political-activity', key: 'socialOrPoliticalActivities', title: 'Social and political activities', singular: 'Social or political activity', icon: 'users', multiple: true },
    { id: 'volunteering', key: 'volunteering', title: 'Volunteering', singular: 'Volunteering', icon: 'hand', multiple: true },
    { id: 'custom-section', key: 'customSections', title: 'Additional information', singular: 'Custom section', icon: 'plus', special: 'custom' }
  ];

  const uid = () => (global.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : 'cv-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);

  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }

  function emptyRecord() {
    return { id: uid(), title: '', startDate: '', endDate: '', ongoing: false, description: '', links: [], mediaAttachments: [] };
  }

  function createEmpty() {
    return {
      id: uid(),
      profile: {
        language: 'en',
        personalInformation: {
          firstName: '', lastName: '', personalMottoLine: '', personalDescription: '',
          dateOfBirth: '', birthplace: { city: '', country: null }, sex: '', nationalities: [],
          addresses: [], socialMediaWebsites: [], emails: [], phones: [], websites: [],
          instantMessengers: [], legalDocuments: [], workPermits: []
        },
        workExperiences: { solidWorkExperiences: [], groupedWorkExperiences: [] },
        educationTrainings: [],
        languageSkills: { nativeLanguages: [], otherLanguages: [], showGuidanceLevelSentence: true },
        profileSkills: { other: [], groups: [], mediaAttachments: [] },
        skillsAssessment: { assessment: null, mediaAttachments: [] },
        drivingLicence: { licences: [], custom: '', mediaAttachments: [] },
        certifications: [], conferenceSeminars: [], creativeWorks: [], honoursAwards: [],
        hobbiesInterests: [], memberships: [], projects: [], publications: [], recommendations: [],
        socialOrPoliticalActivities: [], volunteering: [], customSections: [],
        preference: { id: '', profileId: '', profileStructure: [{ section: 'personal-information', enabled: true, order: 0 }], dateFormat: 'dd/MM/yyyy' },
        profilePicture: null
      },
      template: { templateName: 'classic', displayLogo: 'first', displayPageNumber: false, closingStatement: null, color: 'none', fontSize: 'medium' },
      profilePicture: null
    };
  }

  function addSampleSections(cv) {
    const p = cv.profile;
    p.personalInformation = {
      ...p.personalInformation,
      firstName: 'Alex', lastName: 'Morgan', personalMottoLine: 'Product designer',
      personalDescription: '<p>Product designer with six years of experience creating accessible digital services, collaborative design systems and clear user experiences.</p>',
      dateOfBirth: '1992-05-14', birthplace: { city: 'Brussels', country: { label: 'Belgium', value: 'BE' } },
      sex: 'Do not indicate', nationalities: [{ label: 'Belgian', value: 'BE' }],
      emails: ['alex.morgan@example.com'],
      phones: [{ phoneNumberType: 'Mobile', phonePrefix: '+32', phoneNumber: '555 22 33 44' }],
      websites: [{ url: 'https://alex-morgan.example.com' }],
      addresses: [{ type: 'Home', addressPart1: '12 Example Avenue', addressPart2: 'Apartment 4', postalCode: '1000', city: 'Brussels', country: { label: 'Belgium', value: 'BE' } }],
      socialMediaWebsites: [{ provider: 'Portfolio', username: 'alex-morgan-example', url: 'https://portfolio.example/alex-morgan' }],
      instantMessengers: []
    };
    p.workExperiences.solidWorkExperiences = [
      {
        id: uid(),
        employerDetails: { employer: 'North Star Studio', organisationDepartment: 'Digital Services', organisationBusinessSector: 'Information and communication', organisationWebsite: 'https://northstar.example.com', organisationContactEmail: 'hello@northstar.example.com', organisationAddress: { addressPart1: '40 Demo Street', addressPart2: '', postalCode: '1000', city: 'Brussels', country: { label: 'Belgium', value: 'BE' } } },
        workExperience: { id: uid(), occupation: { label: 'Senior Product Designer', uri: null }, startDate: '2023-01-01', endDate: '', ongoing: true, mainActivities: '<ul><li>Lead discovery and delivery for accessible public services.</li><li>Maintain a multi-product design system with engineering teams.</li><li>Facilitate research and usability sessions.</li></ul>', links: [], mediaAttachments: [] }
      },
      {
        id: uid(),
        employerDetails: { employer: 'Civic Lab', organisationDepartment: 'Innovation', organisationBusinessSector: 'Professional, scientific and technical activities', organisationWebsite: '', organisationContactEmail: '', organisationAddress: { addressPart1: '', addressPart2: '', postalCode: '', city: 'Ghent', country: { label: 'Belgium', value: 'BE' } } },
        workExperience: { id: uid(), occupation: { label: 'UX Designer', uri: null }, startDate: '2020-02-01', endDate: '2022-12-31', ongoing: false, mainActivities: '<p>Designed responsive prototypes and improved accessibility across citizen-facing applications.</p>', links: [], mediaAttachments: [] }
      }
    ];
    p.educationTrainings = [{ id: uid(), qualification: 'Master of Design', organisationName: 'European Design Institute', studyFields: [{ label: 'Interaction design' }], website: 'https://design.example.edu', eqf: 'EQF level 7', city: 'Brussels', country: { label: 'Belgium', value: 'BE' }, startDate: '2015-09-01', endDate: '2017-06-30', ongoing: false, finalGrade: 'Distinction', thesis: 'Inclusive patterns for digital public services', description: '<p>Human-centred design, research methods and accessible interaction.</p>', nationalClassification: '', typeOfCredits: 'ECTS', numberOfCredits: '120', validUntil: '', links: [], mediaAttachments: [] }];
    p.languageSkills = { nativeLanguages: [{ id: uid(), language: { label: 'English', value: 'en', languageCategory: 'spoken' }, mediaAttachments: [] }], otherLanguages: [{ id: uid(), language: { label: 'French', value: 'fr', languageCategory: 'spoken' }, listening: 'C1', reading: 'C1', spokenInteraction: 'B2', spokenProduction: 'B2', writing: 'B2', mediaAttachments: [] }, { id: uid(), language: { label: 'Dutch', value: 'nl', languageCategory: 'spoken' }, listening: 'B2', reading: 'B2', spokenInteraction: 'B1', spokenProduction: 'B1', writing: 'A2', mediaAttachments: [] }], showGuidanceLevelSentence: true };
    p.profileSkills = { other: [{ label: 'Accessibility audits', type: 'digitalSkill' }, { label: 'Visual design', type: 'digitalSkill' }], groups: [{ id: uid(), name: 'Design and research', skills: [{ label: 'Design systems', type: 'escoSkill' }, { label: 'User research', type: 'escoSkill' }, { label: 'Prototyping', type: 'escoSkill' }] }], mediaAttachments: [] };
    p.certifications = [{ id: uid(), title: 'Professional Accessibility Specialist', institution: 'Example Certification Board', date: '2024-06-15', learningMode: 'Online', description: '<p>Accessibility evaluation, inclusive design and WCAG conformance.</p>', links: ['https://certificate.example.com/alex'], mediaAttachments: [] }];
    p.projects = [{ id: uid(), title: 'Accessible Services Design System', startDate: '2023-03-01', endDate: '', ongoing: true, description: '<p>A reusable library of accessible components and guidance adopted by six product teams.</p>', links: ['https://design-system.example.com'], mediaAttachments: [] }];
    p.publications = [{ id: uid(), title: 'Designing Public Services for Everyone', year: '2024', doi: 'https://example.com/publication', reference: 'Morgan, A. (2024), Inclusive Design Review', authors: 'Alex Morgan', journalConference: 'Inclusive Design Review', volumeIssuePages: 'Vol. 3 Issue 2, p150-158', publisher: 'Example Press', description: '<p>Practical methods for building more inclusive digital services.</p>', links: [], mediaAttachments: [] }];
    p.honoursAwards = [{ id: uid(), title: 'Public Service Design Award', institution: 'Example Design Forum', date: '2023-11-20', description: '<p>Recognition for accessible service innovation.</p>', links: [], mediaAttachments: [] }];
    p.conferenceSeminars = [{ id: uid(), title: 'European Accessibility Summit', startDate: '2024-09-10', endDate: '2024-09-11', location: 'Brussels', description: '<p>Workshop facilitator: operationalising accessibility in cross-functional teams.</p>', links: [], mediaAttachments: [] }];
    p.creativeWorks = [{ id: uid(), title: 'Inclusive Icons', startDate: '2022-01-01', endDate: '', ongoing: true, description: '<p>An open collection of clear, inclusive interface illustrations.</p>', links: [], mediaAttachments: [] }];
    p.hobbiesInterests = [{ id: uid(), title: 'Photography and urban sketching', description: '<p>Documenting public spaces and how people use them.</p>', links: [], mediaAttachments: [] }];
    p.memberships = [{ id: uid(), title: 'Interaction Design Association', location: 'Belgium', startDate: '2021-01-01', endDate: '', ongoing: true, description: '<p>Member and local event volunteer.</p>', links: [], mediaAttachments: [] }];
    p.recommendations = [{ id: uid(), name: 'Jordan Lee', role: 'Engineering Lead', email: 'jordan.lee@example.com', phone: '+32 555 11 22 33', description: '<p>Alex brings clarity to complex problems and builds strong bridges between design and engineering.</p>', links: [], mediaAttachments: [] }];
    p.socialOrPoliticalActivities = [{ id: uid(), title: 'Digital Inclusion Mentor', location: 'Brussels', startDate: '2022-05-01', endDate: '', ongoing: true, description: '<p>Mentoring people starting careers in digital design.</p>', links: [], mediaAttachments: [] }];
    p.volunteering = [{ id: uid(), title: 'Community Workshop Facilitator', location: 'Brussels', startDate: '2021-02-01', endDate: '', ongoing: true, description: '<p>Monthly digital skills workshops for local community groups.</p>', links: [], mediaAttachments: [] }];
    p.drivingLicence = { licences: ['B'], custom: '', mediaAttachments: [] };
    p.customSections = [{ id: uid(), title: 'Additional information', records: [{ id: uid(), title: 'Open source contributions', startDate: '', endDate: '', ongoing: false, content: '<p>Contributor to accessibility documentation and community design resources.</p>', links: [], mediaAttachments: [] }] }];
    p.preference.profileStructure = SECTION_DEFINITIONS.map((section, order) => ({ section: section.id, enabled: true, order }));
    cv.template = { templateName: 'classic', displayLogo: 'first', displayPageNumber: true, color: 'light-blue', fontSize: 'medium', closingStatement: { statement: 'I confirm that the information in this CV is accurate.', place: 'Brussels', date: '2026-12-17', signature: null } };
    return cv;
  }

  function createSample() { return addSampleSections(createEmpty()); }

  function mergeDefaults(defaults, value) {
    if (Array.isArray(defaults)) return Array.isArray(value) ? value : defaults;
    if (defaults && typeof defaults === 'object') {
      const result = {};
      for (const key of Object.keys(defaults)) result[key] = mergeDefaults(defaults[key], value ? value[key] : undefined);
      if (value && typeof value === 'object') for (const key of Object.keys(value)) if (!(key in result)) result[key] = value[key];
      return result;
    }
    return value === undefined || value === null ? defaults : value;
  }

  function normalize(input) {
    const source = input && input.cv && input.cv.profile ? input.cv : input;
    if (!source || !source.profile) return createEmpty();
    const normalized = mergeDefaults(createEmpty(), clone(source));
    normalized.id = source.id || uid();
    const templateAliases = { 'cv-formal': 'classic', 'cv-semi-formal': 'sidebar', 'cv-3': 'modern', 'cv-4': 'timeline' };
    normalized.template.templateName = templateAliases[normalized.template.templateName] || normalized.template.templateName;
    if (!['classic', 'sidebar', 'modern', 'timeline'].includes(normalized.template.templateName)) normalized.template.templateName = 'classic';
    normalized.template.displayPageNumber = normalized.template.displayPageNumber === true || normalized.template.displayPageNumber === 'true';
    normalized.profile.preference.profileStructure = Array.isArray(normalized.profile.preference.profileStructure)
      ? normalized.profile.preference.profileStructure.map((item, index) => typeof item === 'string' ? { section: item, enabled: true, order: index } : { enabled: true, order: index, ...item })
      : [];
    normalized.profilePicture = normalized.profilePicture || normalized.profile.profilePicture || null;
    normalized.profile.profilePicture = normalized.profilePicture;
    return normalized;
  }

  function createLibraryRecord(cv, name) {
    const now = new Date().toISOString();
    const normalized = normalize(cv);
    return { id: normalized.id, name: (name || 'Untitled CV').trim().slice(0, 99), createdAt: now, updatedAt: now, cv: normalized };
  }

  function validate(cv) {
    const errors = {};
    const personal = cv.profile.personalInformation;
    if (!personal.firstName.trim()) errors.firstName = 'Enter your first name.';
    if (!personal.lastName.trim()) errors.lastName = 'Enter your last name.';
    personal.emails.forEach((email, index) => {
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors['email-' + index] = 'Enter a valid email address.';
    });
    if (cv.template.closingStatement) {
      if ((cv.template.closingStatement.statement || '').length > 500) errors.statement = 'Use no more than 500 characters.';
      if ((cv.template.closingStatement.place || '').length > 99) errors.place = 'Use no more than 99 characters.';
    }
    return errors;
  }

  function hasContent(value) {
    if (value == null) return false;
    if (typeof value === 'string') return value.replace(/<[^>]*>/g, '').trim().length > 0;
    if (Array.isArray(value)) return value.some(hasContent);
    if (typeof value === 'object') return Object.values(value).some(hasContent);
    return Boolean(value);
  }

  function stripImages(cv) {
    const clean = clone(cv);
    if (!clean) return clean;
    clean.profilePicture = null;
    if (clean.profile) clean.profile.profilePicture = null;
    if (clean.template && clean.template.closingStatement) clean.template.closingStatement.signature = null;
    return clean;
  }

  function createJsonFormatTemplate(lang = 'en') {
    const sample = stripImages(createSample());
    sample.profile.language = ['en', 'es', 'pt'].includes(lang) ? lang : 'en';
    return {
      format: 'OpenPassCV',
      version: 2,
      _schemaGuide: {
        description: 'OpenPass CV JSON schema & template (Europass-compatible). Give this file to an AI agent to generate tailored CV variations for mass production.',
        enums: {
          'profile.language': ['en', 'es', 'pt'],
          'profile.preference.dateFormat': ['dd/MM/yyyy', 'd MMM yyyy', 'd/M/yyyy', 'd/M/yy', 'MM/dd/yyyy', 'yyyy/MM/dd'],
          'profile.personalInformation.sex': ['Male', 'Female', 'Other', 'Do not indicate'],
          'template.templateName': ['classic', 'sidebar', 'modern', 'timeline', 'cv-formal', 'cv-semi-formal', 'cv-3', 'cv-4'],
          'template.color': ['none', 'dark-blue', 'light-blue', 'dark-green', 'light-green', 'dark-purple', 'light-purple'],
          'template.fontSize': ['small', 'medium', 'large'],
          'template.displayLogo': ['first', 'all', 'none'],
          cefrLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
          learningMode: ['Work based', 'Project based', 'Presential', 'Online', 'Hybrid', 'Blended', 'Research-Lab based'],
          eqf: ['EQF level 1', 'EQF level 2', 'EQF level 3', 'EQF level 4', 'EQF level 5', 'EQF level 6', 'EQF level 7', 'EQF level 8']
        },
        notes: [
          'Dates accept YYYY, YYYY-MM, or YYYY-MM-DD.',
          'Rich text fields (personalDescription, mainActivities, description, content) accept plain text or clean HTML (<p>, <ul><li>, <strong>, <em>).',
          'Set profilePicture to null when generating JSONs in bulk; enable "Keep/apply saved photo on JSON import" in OpenPass CV to attach your photo automatically regardless of what the JSON contains.'
        ]
      },
      name: 'Target Role — Candidate Name',
      cv: sample
    };
  }

  global.FolioModel = { SECTION_DEFINITIONS, uid, clone, createEmpty, createSample, createLibraryRecord, normalize, validate, emptyRecord, hasContent, stripImages, createJsonFormatTemplate };
})(window);
