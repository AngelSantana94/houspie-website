import type { Locale } from '../i18n/config';
import type { LegalDoc } from './legal-types';

// Datos del responsable: se cambian aquí y se actualizan las tres versiones.
export const company = {
  name: 'Houspie',
  enterprise: '0778.417.872',
  address: 'Bruggestraat 6/0.02, 8750 Zwevezele (Wingene), België',
  email: 'Houspie@outlook.com',
  website: 'https://houspie.be',
  // Pendiente de confirmar: si se rellenan, aparecen en las Condiciones generales.
  vat: '',        // p. ej. 'BE 0778.417.872' (solo si estás dado de alta en IVA)
  legalForm: '',  // p. ej. 'Eenmanszaak'
};

// Autoridad belga de protección de datos (para el derecho de reclamación).
export const authority = {
  address: 'Drukpersstraat 35, 1000 Brussel',
  email: 'contact@apd-gba.be',
  website: 'https://www.gegevensbeschermingsautoriteit.be',
};

const es: LegalDoc = {
  title: 'Política de privacidad',
  description: 'Cómo recoge, utiliza y protege Houspie los datos personales de quienes visitan su web o contactan con ella.',
  updatedLabel: 'Última actualización',
  updated: '21 de diciembre de 2026',
  back: '← Volver al inicio',
  sections: [
    {
      title: '1. Responsable del tratamiento',
      blocks: [
        { p: 'Esta Política de Privacidad explica cómo se recogen y utilizan los datos personales de las personas que visitan la página web de Houspie o contactan con nosotros a través de ella.' },
        { p: 'El responsable del tratamiento es:' },
        { ul: [
          '**Nombre comercial:** {name}',
          '**Número de empresa (BCE/KBO):** {enterprise}',
          '**Dirección:** {address}',
          '**Correo electrónico:** {email}',
          '**Página web:** {website}',
        ] },
        { p: 'Houspie trata los datos personales de conformidad con el Reglamento (UE) 2016/679, General de Protección de Datos (RGPD), y con la legislación belga aplicable en materia de protección de datos.' },
      ],
    },
    {
      title: '2. Qué datos personales podemos recoger',
      blocks: [
        { p: 'Dependiendo de cómo interactúes con nuestra página web, podemos recoger y tratar los siguientes datos.' },
        { p: '**Datos que nos facilitas directamente:**' },
        { ul: [
          'Nombre y apellidos.',
          'Dirección de correo electrónico.',
          'Número de teléfono, si lo facilitas.',
          'Nombre de tu empresa o actividad profesional.',
          'Información sobre el proyecto o servicio que solicitas.',
          'Cualquier información adicional que incluyas voluntariamente en un mensaje o formulario.',
        ] },
        { p: '**Datos técnicos de navegación:**' },
        { ul: [
          'Dirección IP.',
          'Tipo de dispositivo, navegador y sistema operativo.',
          'Fecha, hora y páginas visitadas.',
          'Información técnica necesaria para garantizar la seguridad y el correcto funcionamiento de la web.',
        ] },
        { p: '**Cookies:**' },
        { p: 'Esta web no utiliza actualmente cookies de analítica ni de publicidad. Si en el futuro incorporamos cookies que requieran tu consentimiento, te lo pediremos mediante el aviso de cookies antes de instalarlas y lo explicaremos en nuestra Política de Cookies.' },
      ],
    },
    {
      title: '3. Para qué utilizamos los datos personales',
      blocks: [
        { p: 'Utilizamos los datos personales exclusivamente para finalidades relacionadas con nuestra actividad y la prestación de nuestros servicios, entre ellas:' },
        { ul: [
          'Responder a consultas y solicitudes de información.',
          'Preparar propuestas, presupuestos y demostraciones de nuestros servicios.',
          'Contactar con posibles clientes en relación con sus proyectos.',
          'Gestionar la relación comercial y contractual con nuestros clientes.',
          'Prestar los servicios contratados y ofrecer asistencia relacionada con ellos.',
          'Cumplir las obligaciones legales y administrativas aplicables.',
          'Mantener la seguridad y el funcionamiento de nuestra página web.',
        ] },
        { p: 'Houspie no utilizará los datos personales para finalidades incompatibles con aquellas para las que fueron recogidos.' },
      ],
    },
    {
      title: '4. Base jurídica del tratamiento',
      blocks: [
        { p: 'El tratamiento de los datos personales se realiza sobre una o varias de las siguientes bases jurídicas:' },
        { ul: [
          '**Medidas precontractuales:** cuando solicitas información, una demostración o un presupuesto antes de contratar un servicio.',
          '**Ejecución de un contrato:** cuando el tratamiento es necesario para prestar un servicio contratado.',
          '**Obligación legal:** cuando debemos conservar o comunicar determinados datos para cumplir obligaciones legales, fiscales o contables.',
          '**Interés legítimo:** para responder y gestionar comunicaciones profesionales, proteger nuestros sistemas y mantener el funcionamiento seguro de la web, siempre respetando tus derechos y libertades.',
          '**Consentimiento:** cuando sea necesario, por ejemplo, para determinadas cookies o comunicaciones comerciales que requieran autorización.',
        ] },
        { p: 'Cuando el tratamiento se base en el consentimiento, puedes retirarlo en cualquier momento. La retirada no afectará a la licitud del tratamiento realizado antes de ella.' },
      ],
    },
    {
      title: '5. Formularios y comunicaciones',
      blocks: [
        { p: 'Cuando utilizas los formularios de contacto o de solicitud de demostración de Houspie, los datos que facilitas se usan para responder a tu solicitud y, cuando corresponda, preparar una propuesta relacionada con los servicios solicitados.' },
        { p: 'No utilizaremos tus datos para enviarte comunicaciones comerciales no relacionadas con tu solicitud, salvo que exista una base jurídica válida para ello.' },
        { p: 'Te pedimos que facilites información veraz y actualizada y que no incluyas en los formularios datos personales de terceros sin una base legítima para hacerlo.' },
      ],
    },
    {
      title: '6. Conservación de los datos',
      blocks: [
        { p: 'Conservaremos los datos personales únicamente durante el tiempo necesario para cumplir las finalidades para las que fueron recogidos. En particular:' },
        { ul: [
          'Las consultas comerciales se conservarán durante el tiempo necesario para atenderlas y hacer el seguimiento correspondiente.',
          'Los datos de una relación contractual se conservarán durante la vigencia de la relación y, después, durante los plazos exigidos por la legislación aplicable.',
          'Los datos sujetos a obligaciones fiscales, contables o legales se conservarán durante los plazos que establezca la normativa.',
          'Los datos tratados sobre la base del consentimiento se conservarán hasta que se retire, salvo que exista otra base jurídica que permita continuar el tratamiento.',
          'Los datos técnicos y de navegación se conservarán durante los periodos establecidos para cada finalidad y herramienta utilizada.',
        ] },
        { p: 'Una vez cumplidos los plazos aplicables, los datos se eliminarán o anonimizarán de forma segura, cuando corresponda.' },
      ],
    },
    {
      title: '7. Destinatarios y proveedores de servicios',
      blocks: [
        { p: 'Houspie no vende ni alquila los datos personales de sus usuarios.' },
        { p: 'Para desarrollar su actividad, puede recurrir a proveedores externos que necesiten acceder a determinados datos para prestar servicios como:' },
        { ul: [
          'Alojamiento y mantenimiento de la infraestructura web.',
          'Servicios de correo electrónico y comunicación.',
          'Servicio de envío de formularios (FormSubmit), que reenvía por correo electrónico los mensajes enviados desde el formulario de contacto.',
          'Servicios de mensajería (WhatsApp), cuando decides contactarnos por ese canal.',
          'Herramientas de gestión y almacenamiento.',
          'Servicios técnicos y de seguridad.',
        ] },
        { p: 'Estos proveedores tratarán los datos únicamente en la medida necesaria para prestar sus servicios y de acuerdo con las condiciones contractuales y garantías de protección de datos aplicables.' },
        { p: 'Houspie también podrá comunicar datos cuando exista una obligación legal o cuando sea necesario para ejercer o defender sus derechos.' },
      ],
    },
    {
      title: '8. Transferencias internacionales de datos',
      blocks: [
        { p: 'Algunos proveedores tecnológicos pueden prestar sus servicios desde países situados fuera del Espacio Económico Europeo.' },
        { p: 'Cuando se produzca una transferencia internacional de datos personales, procuraremos que se realice de conformidad con el RGPD y con las garantías adecuadas, como una decisión de adecuación de la Comisión Europea o cláusulas contractuales tipo, cuando sean necesarias.' },
      ],
    },
    {
      title: '9. Tus derechos',
      blocks: [
        { p: 'De acuerdo con el RGPD, puedes ejercer, cuando corresponda, los siguientes derechos:' },
        { ul: [
          '**Acceso:** saber si tratamos tus datos y obtener una copia de ellos.',
          '**Rectificación:** solicitar la corrección de datos inexactos o incompletos.',
          '**Supresión:** solicitar la eliminación de tus datos en los casos previstos por la normativa.',
          '**Limitación del tratamiento:** solicitar que se limite temporalmente el uso de tus datos en determinadas circunstancias.',
          '**Oposición:** oponerte a determinados tratamientos basados en el interés legítimo.',
          '**Portabilidad:** recibir los datos que nos has facilitado en un formato estructurado y de uso común, cuando se cumplan los requisitos legales.',
          '**Retirada del consentimiento:** cuando el tratamiento se base en el consentimiento, retirarlo en cualquier momento.',
        ] },
        { p: 'Para ejercer estos derechos, escríbenos a {email}. Responderemos en el plazo legal y, si hay dudas razonables sobre tu identidad, podremos pedirte que la acredites.' },
      ],
    },
    {
      title: '10. Seguridad',
      blocks: [
        { p: 'Aplicamos medidas técnicas y organizativas adecuadas para proteger los datos personales frente al acceso no autorizado, la pérdida, la alteración o la divulgación indebida.' },
      ],
    },
    {
      title: '11. Reclamaciones ante la autoridad de control',
      blocks: [
        { p: 'Si consideras que tus datos personales no se tratan conforme a la normativa, puedes ponerte en contacto con nosotros en {email} para que lo revisemos. También tienes derecho a presentar una reclamación ante la autoridad belga de protección de datos:' },
        { p: '{gba}' },
      ],
    },
    {
      title: '12. Cambios en esta política',
      blocks: [
        { p: 'Podemos actualizar esta política para reflejar cambios en nuestra actividad, en la web o en la normativa. La fecha de la última actualización figura al inicio de este documento.' },
      ],
    },
  ],
};

const en: LegalDoc = {
  title: 'Privacy policy',
  description: 'How Houspie collects, uses and protects the personal data of people who visit its website or get in touch.',
  updatedLabel: 'Last updated',
  updated: '21 December 2026',
  back: '← Back to home',
  sections: [
    {
      title: '1. Data controller',
      blocks: [
        { p: 'This Privacy Policy explains how personal data is collected and used when you visit the Houspie website or contact us through it.' },
        { p: 'The data controller is:' },
        { ul: [
          '**Trade name:** {name}',
          '**Company number (BCE/KBO):** {enterprise}',
          '**Address:** {address}',
          '**Email:** {email}',
          '**Website:** {website}',
        ] },
        { p: 'Houspie processes personal data in accordance with Regulation (EU) 2016/679, the General Data Protection Regulation (GDPR), and the applicable Belgian data protection legislation.' },
      ],
    },
    {
      title: '2. What personal data we may collect',
      blocks: [
        { p: 'Depending on how you interact with our website, we may collect and process the following data.' },
        { p: '**Data you give us directly:**' },
        { ul: [
          'First and last name.',
          'Email address.',
          'Phone number, if you provide it.',
          'The name of your company or professional activity.',
          'Information about the project or service you request.',
          'Any additional information you voluntarily include in a message or form.',
        ] },
        { p: '**Technical browsing data:**' },
        { ul: [
          'IP address.',
          'Device type, browser and operating system.',
          'Date, time and pages visited.',
          'Technical information needed to keep the site secure and working properly.',
        ] },
        { p: '**Cookies:**' },
        { p: 'This website does not currently use analytics or advertising cookies. If we add cookies in the future that require your consent, we will ask for it through the cookie banner before installing them and explain them in our Cookie Policy.' },
      ],
    },
    {
      title: '3. What we use personal data for',
      blocks: [
        { p: 'We use personal data only for purposes related to our business and the delivery of our services, including:' },
        { ul: [
          'Answering enquiries and requests for information.',
          'Preparing proposals, quotes and demonstrations of our services.',
          'Contacting potential customers about their projects.',
          'Managing the commercial and contractual relationship with our customers.',
          'Delivering the services you have hired and providing related support.',
          'Complying with applicable legal and administrative obligations.',
          'Keeping our website secure and working.',
        ] },
        { p: 'Houspie will not use personal data for purposes incompatible with those for which it was collected.' },
      ],
    },
    {
      title: '4. Legal basis for processing',
      blocks: [
        { p: 'Personal data is processed on one or more of the following legal bases:' },
        { ul: [
          '**Pre-contractual measures:** when you ask for information, a demonstration or a quote before hiring a service.',
          '**Performance of a contract:** when processing is necessary to deliver a service you have hired.',
          '**Legal obligation:** when we must keep or disclose certain data to meet legal, tax or accounting obligations.',
          '**Legitimate interest:** to answer and manage professional communications, protect our systems and keep the website secure, always respecting your rights and freedoms.',
          '**Consent:** where required, for example for certain cookies or marketing communications that need authorisation.',
        ] },
        { p: 'Where processing is based on consent, you can withdraw it at any time. Withdrawal does not affect the lawfulness of processing carried out before it.' },
      ],
    },
    {
      title: '5. Forms and communications',
      blocks: [
        { p: 'When you use Houspie’s contact or demo request forms, the data you provide is used to reply to your request and, where appropriate, to prepare a proposal for the services you asked about.' },
        { p: 'We will not use your data to send you marketing messages unrelated to your request, unless there is a valid legal basis to do so.' },
        { p: 'Please provide accurate, up-to-date information and do not include third parties’ personal data in the forms without a legitimate basis for doing so.' },
      ],
    },
    {
      title: '6. How long we keep data',
      blocks: [
        { p: 'We keep personal data only for as long as necessary to fulfil the purposes for which it was collected. In particular:' },
        { ul: [
          'Business enquiries are kept for as long as needed to handle them and follow up.',
          'Data relating to a contractual relationship is kept for the duration of the relationship and afterwards for the periods required by applicable law.',
          'Data subject to tax, accounting or legal obligations is kept for the periods set by the relevant rules.',
          'Data processed on the basis of consent is kept until consent is withdrawn, unless another legal basis allows processing to continue.',
          'Technical and browsing data is kept for the periods set for each purpose and tool used.',
        ] },
        { p: 'Once the applicable periods have ended, data will be securely deleted or anonymised, where appropriate.' },
      ],
    },
    {
      title: '7. Recipients and service providers',
      blocks: [
        { p: 'Houspie does not sell or rent its users’ personal data.' },
        { p: 'To run its business, it may use external providers who need access to certain data to provide services such as:' },
        { ul: [
          'Hosting and maintenance of the web infrastructure.',
          'Email and communication services.',
          'Form-handling service (FormSubmit), which forwards messages sent through the contact form by email.',
          'Messaging services (WhatsApp), when you choose to contact us through that channel.',
          'Management and storage tools.',
          'Technical and security services.',
        ] },
        { p: 'These providers will process data only as far as necessary to provide their services and in line with the applicable contractual terms and data protection safeguards.' },
        { p: 'Houspie may also disclose data where there is a legal obligation or where necessary to exercise or defend its rights.' },
      ],
    },
    {
      title: '8. International data transfers',
      blocks: [
        { p: 'Some technology providers may deliver their services from countries outside the European Economic Area.' },
        { p: 'Where personal data is transferred internationally, we will aim to do so in line with the GDPR and with appropriate safeguards, such as a European Commission adequacy decision or standard contractual clauses, where required.' },
      ],
    },
    {
      title: '9. Your rights',
      blocks: [
        { p: 'Under the GDPR, you may exercise the following rights where applicable:' },
        { ul: [
          '**Access:** find out whether we process your data and obtain a copy of it.',
          '**Rectification:** ask for inaccurate or incomplete data to be corrected.',
          '**Erasure:** ask for your data to be deleted in the cases provided for by law.',
          '**Restriction of processing:** ask for the use of your data to be temporarily limited in certain circumstances.',
          '**Objection:** object to certain processing based on legitimate interest.',
          '**Portability:** receive the data you gave us in a structured, commonly used format, where the legal requirements are met.',
          '**Withdrawal of consent:** where processing is based on consent, withdraw it at any time.',
        ] },
        { p: 'To exercise these rights, write to us at {email}. We will reply within the legal deadline and, if there is reasonable doubt about your identity, we may ask you to verify it.' },
      ],
    },
    {
      title: '10. Security',
      blocks: [
        { p: 'We apply appropriate technical and organisational measures to protect personal data against unauthorised access, loss, alteration or improper disclosure.' },
      ],
    },
    {
      title: '11. Complaints to the supervisory authority',
      blocks: [
        { p: 'If you believe your personal data is not being processed in line with the rules, you can contact us at {email} so we can look into it. You also have the right to lodge a complaint with the Belgian data protection authority:' },
        { p: '{gba}' },
      ],
    },
    {
      title: '12. Changes to this policy',
      blocks: [
        { p: 'We may update this policy to reflect changes in our business, the website or the law. The date of the last update is shown at the top of this document.' },
      ],
    },
  ],
};

const nl: LegalDoc = {
  title: 'Privacybeleid',
  description: 'Hoe Houspie persoonsgegevens verzamelt, gebruikt en beschermt van wie de website bezoekt of contact opneemt.',
  updatedLabel: 'Laatst bijgewerkt',
  updated: '21 december 2026',
  back: '← Terug naar home',
  sections: [
    {
      title: '1. Verwerkingsverantwoordelijke',
      blocks: [
        { p: 'Dit privacybeleid legt uit hoe persoonsgegevens worden verzameld en gebruikt van personen die de website van Houspie bezoeken of via de website contact met ons opnemen.' },
        { p: 'De verwerkingsverantwoordelijke is:' },
        { ul: [
          '**Handelsnaam:** {name}',
          '**Ondernemingsnummer (KBO):** {enterprise}',
          '**Adres:** {address}',
          '**E-mail:** {email}',
          '**Website:** {website}',
        ] },
        { p: 'Houspie verwerkt persoonsgegevens in overeenstemming met Verordening (EU) 2016/679, de Algemene Verordening Gegevensbescherming (AVG), en de toepasselijke Belgische wetgeving inzake gegevensbescherming.' },
      ],
    },
    {
      title: '2. Welke persoonsgegevens we kunnen verzamelen',
      blocks: [
        { p: 'Afhankelijk van hoe je onze website gebruikt, kunnen we de volgende gegevens verzamelen en verwerken.' },
        { p: '**Gegevens die je ons rechtstreeks bezorgt:**' },
        { ul: [
          'Voor- en achternaam.',
          'E-mailadres.',
          'Telefoonnummer, als je dat meedeelt.',
          'De naam van je bedrijf of beroepsactiviteit.',
          'Informatie over het project of de dienst waarvoor je een aanvraag doet.',
          'Alle bijkomende informatie die je vrijwillig in een bericht of formulier opneemt.',
        ] },
        { p: '**Technische surfgegevens:**' },
        { ul: [
          'IP-adres.',
          'Type toestel, browser en besturingssysteem.',
          'Datum, uur en bezochte pagina’s.',
          'Technische informatie die nodig is om de website veilig en correct te laten werken.',
        ] },
        { p: '**Cookies:**' },
        { p: 'Deze website gebruikt momenteel geen analytische of advertentiecookies. Als we in de toekomst cookies toevoegen waarvoor je toestemming nodig is, vragen we die via de cookiebanner voordat we ze plaatsen en leggen we ze uit in ons cookiebeleid.' },
      ],
    },
    {
      title: '3. Waarvoor we persoonsgegevens gebruiken',
      blocks: [
        { p: 'We gebruiken persoonsgegevens uitsluitend voor doeleinden die verband houden met onze activiteit en het leveren van onze diensten, waaronder:' },
        { ul: [
          'Vragen en verzoeken om informatie beantwoorden.',
          'Voorstellen, offertes en demonstraties van onze diensten opstellen.',
          'Contact opnemen met potentiële klanten over hun projecten.',
          'De commerciële en contractuele relatie met onze klanten beheren.',
          'De bestelde diensten leveren en daarmee verband houdende ondersteuning bieden.',
          'Voldoen aan de toepasselijke wettelijke en administratieve verplichtingen.',
          'Onze website veilig houden en laten werken.',
        ] },
        { p: 'Houspie gebruikt persoonsgegevens niet voor doeleinden die onverenigbaar zijn met die waarvoor ze zijn verzameld.' },
      ],
    },
    {
      title: '4. Rechtsgrond voor de verwerking',
      blocks: [
        { p: 'Persoonsgegevens worden verwerkt op basis van een of meer van de volgende rechtsgronden:' },
        { ul: [
          '**Precontractuele maatregelen:** wanneer je informatie, een demonstratie of een offerte vraagt voordat je een dienst afneemt.',
          '**Uitvoering van een overeenkomst:** wanneer de verwerking nodig is om een afgenomen dienst te leveren.',
          '**Wettelijke verplichting:** wanneer we bepaalde gegevens moeten bewaren of meedelen om aan wettelijke, fiscale of boekhoudkundige verplichtingen te voldoen.',
          '**Gerechtvaardigd belang:** om professionele communicatie te beantwoorden en te beheren, onze systemen te beschermen en de website veilig te houden, steeds met respect voor je rechten en vrijheden.',
          '**Toestemming:** waar nodig, bijvoorbeeld voor bepaalde cookies of commerciële communicatie waarvoor toestemming vereist is.',
        ] },
        { p: 'Wanneer de verwerking op toestemming berust, kun je die op elk moment intrekken. De intrekking laat de rechtmatigheid van de verwerking vóór die intrekking onverlet.' },
      ],
    },
    {
      title: '5. Formulieren en communicatie',
      blocks: [
        { p: 'Wanneer je de contact- of demoformulieren van Houspie gebruikt, worden de gegevens die je meedeelt gebruikt om op je aanvraag te antwoorden en, indien nodig, een voorstel op te stellen voor de gevraagde diensten.' },
        { p: 'We gebruiken je gegevens niet om je commerciële berichten te sturen die niets met je aanvraag te maken hebben, tenzij daarvoor een geldige rechtsgrond bestaat.' },
        { p: 'We vragen je juiste en actuele informatie te geven en in de formulieren geen persoonsgegevens van derden op te nemen zonder een legitieme grond om dat te doen.' },
      ],
    },
    {
      title: '6. Bewaartermijn',
      blocks: [
        { p: 'We bewaren persoonsgegevens alleen zolang dat nodig is om de doeleinden te verwezenlijken waarvoor ze zijn verzameld. In het bijzonder:' },
        { ul: [
          'Commerciële aanvragen worden bewaard zolang nodig om ze af te handelen en op te volgen.',
          'Gegevens over een contractuele relatie worden bewaard tijdens de duur van de relatie en daarna gedurende de termijnen die de toepasselijke wetgeving oplegt.',
          'Gegevens die onder fiscale, boekhoudkundige of wettelijke verplichtingen vallen, worden bewaard gedurende de termijnen die de regelgeving bepaalt.',
          'Gegevens die op basis van toestemming worden verwerkt, worden bewaard tot de toestemming wordt ingetrokken, tenzij een andere rechtsgrond de verwerking mogelijk maakt.',
          'Technische en surfgegevens worden bewaard gedurende de termijnen die voor elk doel en elke gebruikte tool zijn vastgesteld.',
        ] },
        { p: 'Na afloop van de toepasselijke termijnen worden de gegevens op veilige wijze gewist of geanonimiseerd, waar passend.' },
      ],
    },
    {
      title: '7. Ontvangers en dienstverleners',
      blocks: [
        { p: 'Houspie verkoopt of verhuurt de persoonsgegevens van zijn gebruikers niet.' },
        { p: 'Voor zijn activiteit kan Houspie een beroep doen op externe dienstverleners die toegang nodig hebben tot bepaalde gegevens om diensten te leveren zoals:' },
        { ul: [
          'Hosting en onderhoud van de website-infrastructuur.',
          'E-mail- en communicatiediensten.',
          'Formulierdienst (FormSubmit), die berichten uit het contactformulier per e-mail doorstuurt.',
          'Berichtendiensten (WhatsApp), wanneer je ervoor kiest ons via dat kanaal te contacteren.',
          'Beheer- en opslagtools.',
          'Technische en beveiligingsdiensten.',
        ] },
        { p: 'Deze dienstverleners verwerken de gegevens alleen voor zover nodig om hun diensten te leveren en volgens de toepasselijke contractuele voorwaarden en waarborgen voor gegevensbescherming.' },
        { p: 'Houspie kan gegevens ook meedelen wanneer daartoe een wettelijke verplichting bestaat of wanneer dat nodig is om zijn rechten uit te oefenen of te verdedigen.' },
      ],
    },
    {
      title: '8. Doorgifte naar het buitenland',
      blocks: [
        { p: 'Sommige technologiebedrijven leveren hun diensten vanuit landen buiten de Europese Economische Ruimte.' },
        { p: 'Wanneer persoonsgegevens naar het buitenland worden doorgegeven, streven we ernaar dat dit gebeurt in overeenstemming met de AVG en met passende waarborgen, zoals een adequaatheidsbesluit van de Europese Commissie of modelcontractbepalingen, indien vereist.' },
      ],
    },
    {
      title: '9. Je rechten',
      blocks: [
        { p: 'Op grond van de AVG kun je, waar van toepassing, de volgende rechten uitoefenen:' },
        { ul: [
          '**Inzage:** weten of we je gegevens verwerken en er een kopie van krijgen.',
          '**Rectificatie:** onjuiste of onvolledige gegevens laten verbeteren.',
          '**Wissing:** je gegevens laten wissen in de gevallen die de regelgeving voorziet.',
          '**Beperking van de verwerking:** het gebruik van je gegevens in bepaalde omstandigheden tijdelijk laten beperken.',
          '**Bezwaar:** bezwaar maken tegen bepaalde verwerkingen op basis van gerechtvaardigd belang.',
          '**Overdraagbaarheid:** de gegevens die je ons hebt bezorgd ontvangen in een gestructureerd, gangbaar formaat, wanneer aan de wettelijke voorwaarden is voldaan.',
          '**Intrekking van toestemming:** wanneer de verwerking op toestemming berust, die op elk moment intrekken.',
        ] },
        { p: 'Om deze rechten uit te oefenen, schrijf je ons op {email}. We antwoorden binnen de wettelijke termijn en kunnen je, bij redelijke twijfel over je identiteit, vragen die aan te tonen.' },
      ],
    },
    {
      title: '10. Beveiliging',
      blocks: [
        { p: 'We nemen passende technische en organisatorische maatregelen om persoonsgegevens te beschermen tegen onbevoegde toegang, verlies, wijziging of onrechtmatige bekendmaking.' },
      ],
    },
    {
      title: '11. Klachten bij de toezichthoudende autoriteit',
      blocks: [
        { p: 'Als je van mening bent dat je persoonsgegevens niet conform de regels worden verwerkt, kun je contact met ons opnemen op {email} zodat we dit onderzoeken. Je hebt ook het recht om een klacht in te dienen bij de Belgische gegevensbeschermingsautoriteit:' },
        { p: '{gba}' },
      ],
    },
    {
      title: '12. Wijzigingen van dit beleid',
      blocks: [
        { p: 'We kunnen dit beleid bijwerken om wijzigingen in onze activiteit, de website of de regelgeving weer te geven. De datum van de laatste update staat bovenaan dit document.' },
      ],
    },
  ],
};

export const privacy: Record<Locale, LegalDoc> = { es, en, nl };
