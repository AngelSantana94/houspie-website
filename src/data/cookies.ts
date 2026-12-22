import type { Locale } from '../i18n/config';
import type { LegalDoc } from './legal-types';

const es: LegalDoc = {
  title: 'Política de cookies',
  description: 'Qué cookies y tecnologías similares puede utilizar la web de Houspie y cómo puedes gestionarlas.',
  updatedLabel: 'Última actualización',
  updated: '21 de diciembre de 2026',
  back: '← Volver al inicio',
  sections: [
    {
      title: '1. ¿Qué son las cookies?',
      blocks: [
        { p: 'Las cookies son pequeños archivos de texto que algunas páginas web almacenan en el dispositivo del usuario cuando este las visita. Permiten recordar determinadas preferencias, facilitar el funcionamiento de una página y obtener información sobre cómo se utiliza.' },
        { p: 'Además de las cookies, existen otras tecnologías similares que pueden almacenar o consultar información en el dispositivo, o recopilar datos técnicos de navegación.' },
        { p: 'En esta política explicamos qué tecnologías puede utilizar la página web de Houspie, para qué sirven y cómo puedes gestionar tus preferencias.' },
      ],
    },
    {
      title: '2. Situación actual de esta web',
      blocks: [
        { p: 'A fecha de esta política, la web de Houspie no instala cookies de analítica ni de publicidad. Las tipografías se alojan en nuestro propio servidor, por lo que no se envían datos a terceros para cargarlas.' },
        { p: 'La web muestra un aviso de cookies para que puedas elegir. Para recordar tu elección guardamos un dato en el almacenamiento local de tu navegador, algo estrictamente necesario para respetarla. Si activamos una herramienta de analítica (por ejemplo, Google Analytics), solo se cargará si aceptas las cookies analíticas.' },
      ],
    },
    {
      title: '3. Tipos de tecnologías que podríamos utilizar',
      blocks: [
        { p: 'En Houspie buscamos mantener una página web rápida, funcional y sencilla. Si en el futuro incorporamos cookies o herramientas de medición para conocer el rendimiento de nuestra página y mejorar su funcionamiento, se agruparán en las siguientes categorías.' },
        { h3: 'Cookies técnicas o necesarias' },
        { p: 'Son aquellas que permiten el funcionamiento básico y seguro de la página web, así como la gestión de determinadas preferencias del usuario. Por ejemplo, pueden utilizarse para recordar la elección realizada en un aviso de cookies o mantener determinadas funciones técnicas.' },
        { p: 'Estas cookies no se utilizan para elaborar perfiles publicitarios.' },
        { h3: 'Cookies y herramientas analíticas' },
        { p: 'Nos permitirían conocer de forma estadística cómo se utiliza nuestra página web, por ejemplo:' },
        { ul: [
          'Número aproximado de visitas.',
          'Páginas más consultadas.',
          'Procedencia general del tráfico.',
          'Tipo de dispositivo, navegador y sistema operativo.',
          'Información geográfica aproximada.',
          'Rendimiento general de la página.',
        ] },
        { p: 'Esta información nos ayudaría a comprender qué contenidos funcionan mejor y qué aspectos podemos mejorar.' },
        { h3: 'Herramientas de medición de rendimiento' },
        { p: 'Podríamos utilizar herramientas técnicas para analizar la velocidad, estabilidad y rendimiento de nuestra página web, con la finalidad de detectar problemas técnicos y mejorar la experiencia general de navegación.' },
      ],
    },
    {
      title: '4. Herramientas de análisis que podríamos incorporar',
      blocks: [
        { p: 'Esta sección describe las herramientas que valoramos utilizar. **Ninguna está activa a fecha de esta política.**' },
        { h3: 'Google Analytics' },
        { p: 'Google Analytics es un servicio de análisis web proporcionado por Google para obtener estadísticas sobre el uso de una página. Puede utilizar cookies propias, como:' },
        { table: {
          head: ['Cookie', 'Duración predeterminada', 'Finalidad'],
          rows: [
            ['`_ga`', 'Hasta 2 años', 'Distinguir navegadores y ayudar a calcular estadísticas de visitantes.'],
            ['`_ga_<container-id>`', 'Hasta 2 años', 'Mantener información relacionada con el estado de la sesión de Analytics.'],
          ],
        } },
        { p: 'La duración efectiva puede variar según la configuración de Google Analytics y las restricciones del navegador utilizado.' },
        { p: 'Google Analytics puede recopilar información como páginas visitadas, interacciones registradas, información del dispositivo, navegador y ubicación aproximada.' },
        { p: 'No utilizaríamos esta herramienta con la finalidad de identificar personalmente a los visitantes ni de realizar seguimiento publicitario individual. Las cookies analíticas solo se activarían cuando hayas otorgado el consentimiento correspondiente.' },
        { p: 'Más información: [support.google.com/analytics](https://support.google.com/analytics/)' },
        { h3: 'Vercel Web Analytics' },
        { p: 'Vercel Web Analytics permite conocer estadísticas generales de visitas y rendimiento de la página. Según la documentación de Vercel, esta herramienta no utiliza cookies: identifica las visitas mediante un identificador (hash) generado a partir de la solicitud, que es válido durante un único día y se reinicia después, por lo que no permite seguir a una persona entre distintos días ni entre distintos sitios web.' },
        { p: 'Puede proporcionar información estadística como:' },
        { ul: [
          'Visitas y páginas consultadas.',
          'País o ubicación general.',
          'Navegador y sistema operativo.',
          'Tipo de dispositivo.',
          'Procedencia general del tráfico.',
        ] },
        { p: 'Vercel Web Analytics no está destinado a identificar personalmente a los visitantes ni a realizar publicidad personalizada.' },
        { p: 'Más información: [vercel.com/docs/analytics](https://vercel.com/docs/analytics)' },
      ],
    },
    {
      title: '5. Cookies de terceros',
      blocks: [
        { p: 'Algunas herramientas externas que se utilicen en nuestra página pueden tratar información técnica o de navegación desde sus propios servicios. En ese caso, los proveedores tratarán la información de acuerdo con sus respectivas políticas de privacidad y condiciones de servicio.' },
        { p: 'Houspie no utiliza cookies publicitarias para crear perfiles comerciales de los visitantes ni para mostrar anuncios personalizados en función de su navegación.' },
        { p: 'Si en el futuro incorporamos nuevas herramientas que utilicen cookies u otras tecnologías de seguimiento, actualizaremos esta política y solicitaremos el consentimiento cuando sea necesario.' },
      ],
    },
    {
      title: '6. ¿Cómo puedes gestionar tus preferencias?',
      blocks: [
        { p: 'En tu primera visita, la web muestra un aviso de cookies. Puedes aceptar o rechazar las cookies que no sean estrictamente necesarias con la misma facilidad. Mientras no las aceptes, no se carga ninguna herramienta de analítica.' },
        { p: 'Puedes cambiar o retirar tu decisión en cualquier momento desde el enlace «Configuración de cookies» que encontrarás al final de cada página.' },
        { p: 'La aceptación de cookies analíticas es opcional. Si decides rechazarlas, podrás seguir navegando por la página con normalidad.' },
        { p: 'Las cookies estrictamente necesarias no pueden desactivarse desde el sistema de preferencias cuando sean imprescindibles para el funcionamiento de la página.' },
      ],
    },
    {
      title: '7. Cómo eliminar o bloquear cookies desde tu navegador',
      blocks: [
        { p: 'También puedes consultar, bloquear o eliminar cookies desde la configuración de tu navegador. Puedes encontrar instrucciones en las páginas oficiales de los principales navegadores:' },
        { ul: [
          '**Google Chrome:** [support.google.com/accounts/answer/32050](https://support.google.com/accounts/answer/32050)',
          '**Safari:** [support.apple.com/guide/safari](https://support.apple.com/guide/safari/)',
          '**Mozilla Firefox:** [support.mozilla.org](https://support.mozilla.org/)',
          '**Microsoft Edge:** [support.microsoft.com/microsoft-edge](https://support.microsoft.com/microsoft-edge)',
        ] },
        { p: 'Ten en cuenta que bloquear determinadas cookies técnicas puede afectar al funcionamiento de algunas partes de la página web.' },
      ],
    },
    {
      title: '8. Actualizaciones de esta política',
      blocks: [
        { p: 'Houspie podrá modificar esta Política de Cookies cuando se incorporen nuevas herramientas, cambien las tecnologías utilizadas o sea necesario adaptarla a modificaciones legales.' },
        { p: 'La versión vigente estará siempre disponible en nuestra página web e indicará la fecha de su última actualización.' },
      ],
    },
    {
      title: '9. Contacto',
      blocks: [
        { p: 'Si tienes alguna pregunta sobre el uso de cookies o el tratamiento de información en nuestra página web, puedes contactar con nosotros:' },
        { ul: [
          '**{name}**',
          '**Correo electrónico:** {email}',
          '**Página web:** {website}',
        ] },
      ],
    },
  ],
};

const en: LegalDoc = {
  title: 'Cookie policy',
  description: 'Which cookies and similar technologies the Houspie website may use and how you can manage them.',
  updatedLabel: 'Last updated',
  updated: '21 December 2026',
  back: '← Back to home',
  sections: [
    {
      title: '1. What are cookies?',
      blocks: [
        { p: 'Cookies are small text files that some websites store on a user’s device when they visit. They make it possible to remember certain preferences, help a website work and gather information about how it is used.' },
        { p: 'Besides cookies, there are other similar technologies that can store or read information on the device, or collect technical browsing data.' },
        { p: 'This policy explains which technologies the Houspie website may use, what they are for and how you can manage your preferences.' },
      ],
    },
    {
      title: '2. Current situation of this website',
      blocks: [
        { p: 'As of the date of this policy, the Houspie website does not set analytics or advertising cookies. Fonts are hosted on our own server, so no data is sent to third parties to load them.' },
        { p: 'The website shows a cookie banner so you can choose. To remember your choice we store a value in your browser’s local storage, which is strictly necessary to respect it. If we enable an analytics tool (for example, Google Analytics), it will only load if you accept analytics cookies.' },
      ],
    },
    {
      title: '3. Types of technologies we might use',
      blocks: [
        { p: 'At Houspie we aim to keep a fast, functional and simple website. If in the future we add cookies or measurement tools to understand how our site performs and to improve it, they will fall into the following categories.' },
        { h3: 'Technical or necessary cookies' },
        { p: 'These allow the basic and secure operation of the website and the management of certain user preferences. For example, they may be used to remember the choice made in a cookie banner or to keep certain technical functions working.' },
        { p: 'These cookies are not used to build advertising profiles.' },
        { h3: 'Analytics cookies and tools' },
        { p: 'These would let us see, in statistical terms, how our website is used, for example:' },
        { ul: [
          'Approximate number of visits.',
          'Most viewed pages.',
          'General source of traffic.',
          'Device type, browser and operating system.',
          'Approximate geographic information.',
          'General page performance.',
        ] },
        { p: 'This information would help us understand which content works best and what we can improve.' },
        { h3: 'Performance measurement tools' },
        { p: 'We could use technical tools to analyse the speed, stability and performance of our website, in order to detect technical problems and improve the overall browsing experience.' },
      ],
    },
    {
      title: '4. Analytics tools we might add',
      blocks: [
        { p: 'This section describes the tools we are considering. **None of them is active as of the date of this policy.**' },
        { h3: 'Google Analytics' },
        { p: 'Google Analytics is a web analytics service provided by Google to obtain statistics on how a site is used. It may use first-party cookies such as:' },
        { table: {
          head: ['Cookie', 'Default duration', 'Purpose'],
          rows: [
            ['`_ga`', 'Up to 2 years', 'Distinguish browsers and help calculate visitor statistics.'],
            ['`_ga_<container-id>`', 'Up to 2 years', 'Keep information about the state of the Analytics session.'],
          ],
        } },
        { p: 'The actual duration may vary depending on the Google Analytics configuration and the restrictions of the browser used.' },
        { p: 'Google Analytics may collect information such as pages visited, recorded interactions, device and browser information and approximate location.' },
        { p: 'We would not use this tool to personally identify visitors or to carry out individual advertising tracking. Analytics cookies would only be activated once you have given the relevant consent.' },
        { p: 'More information: [support.google.com/analytics](https://support.google.com/analytics/)' },
        { h3: 'Vercel Web Analytics' },
        { p: 'Vercel Web Analytics provides general statistics on visits and page performance. According to Vercel’s documentation, this tool does not use cookies: it identifies visits with an identifier (hash) generated from the request, which is valid for a single day and then reset, so it cannot follow a person across different days or different websites.' },
        { p: 'It can provide statistical information such as:' },
        { ul: [
          'Visits and pages viewed.',
          'Country or general location.',
          'Browser and operating system.',
          'Device type.',
          'General source of traffic.',
        ] },
        { p: 'Vercel Web Analytics is not intended to personally identify visitors or to serve personalised advertising.' },
        { p: 'More information: [vercel.com/docs/analytics](https://vercel.com/docs/analytics)' },
      ],
    },
    {
      title: '5. Third-party cookies',
      blocks: [
        { p: 'Some external tools used on our site may process technical or browsing information from their own services. In that case, the providers will process the information in line with their own privacy policies and terms of service.' },
        { p: 'Houspie does not use advertising cookies to build commercial profiles of visitors or to show personalised ads based on their browsing.' },
        { p: 'If in the future we add new tools that use cookies or other tracking technologies, we will update this policy and ask for consent where necessary.' },
      ],
    },
    {
      title: '6. How can you manage your preferences?',
      blocks: [
        { p: 'On your first visit, the website shows a cookie banner. You can accept or reject cookies that are not strictly necessary with equal ease. Until you accept them, no analytics tool is loaded.' },
        { p: 'You can change or withdraw your decision at any time from the “Cookie settings” link at the bottom of every page.' },
        { p: 'Accepting analytics cookies is optional. If you decide to reject them, you can keep browsing the site as normal.' },
        { p: 'Strictly necessary cookies cannot be switched off from the preferences system when they are essential for the site to work.' },
      ],
    },
    {
      title: '7. How to delete or block cookies in your browser',
      blocks: [
        { p: 'You can also view, block or delete cookies from your browser settings. Instructions are available on the official pages of the main browsers:' },
        { ul: [
          '**Google Chrome:** [support.google.com/accounts/answer/32050](https://support.google.com/accounts/answer/32050)',
          '**Safari:** [support.apple.com/guide/safari](https://support.apple.com/guide/safari/)',
          '**Mozilla Firefox:** [support.mozilla.org](https://support.mozilla.org/)',
          '**Microsoft Edge:** [support.microsoft.com/microsoft-edge](https://support.microsoft.com/microsoft-edge)',
        ] },
        { p: 'Please note that blocking certain technical cookies may affect how some parts of the website work.' },
      ],
    },
    {
      title: '8. Updates to this policy',
      blocks: [
        { p: 'Houspie may change this Cookie Policy when new tools are added, the technologies used change, or it needs to be adapted to legal changes.' },
        { p: 'The current version will always be available on our website and will show the date of its last update.' },
      ],
    },
    {
      title: '9. Contact',
      blocks: [
        { p: 'If you have any questions about the use of cookies or the processing of information on our website, you can contact us:' },
        { ul: [
          '**{name}**',
          '**Email:** {email}',
          '**Website:** {website}',
        ] },
      ],
    },
  ],
};

const nl: LegalDoc = {
  title: 'Cookiebeleid',
  description: 'Welke cookies en vergelijkbare technologieën de website van Houspie kan gebruiken en hoe je ze kunt beheren.',
  updatedLabel: 'Laatst bijgewerkt',
  updated: '21 december 2026',
  back: '← Terug naar home',
  sections: [
    {
      title: '1. Wat zijn cookies?',
      blocks: [
        { p: 'Cookies zijn kleine tekstbestanden die sommige websites op het toestel van de gebruiker opslaan wanneer die ze bezoekt. Ze maken het mogelijk om bepaalde voorkeuren te onthouden, een website vlot te laten werken en informatie te verzamelen over hoe ze wordt gebruikt.' },
        { p: 'Naast cookies bestaan er andere vergelijkbare technologieën die informatie op het toestel kunnen opslaan of raadplegen, of technische surfgegevens kunnen verzamelen.' },
        { p: 'In dit beleid leggen we uit welke technologieën de website van Houspie kan gebruiken, waarvoor ze dienen en hoe je je voorkeuren kunt beheren.' },
      ],
    },
    {
      title: '2. Huidige situatie van deze website',
      blocks: [
        { p: 'Op de datum van dit beleid plaatst de website van Houspie geen analytische of advertentiecookies. De lettertypes worden op onze eigen server gehost, zodat er geen gegevens naar derden worden gestuurd om ze te laden.' },
        { p: 'De website toont een cookiebanner zodat je kunt kiezen. Om je keuze te onthouden slaan we een waarde op in de lokale opslag van je browser, wat strikt noodzakelijk is om ze te respecteren. Als we een analysetool activeren (bijvoorbeeld Google Analytics), wordt die pas geladen als je de analytische cookies aanvaardt.' },
      ],
    },
    {
      title: '3. Soorten technologieën die we zouden kunnen gebruiken',
      blocks: [
        { p: 'Bij Houspie willen we een snelle, functionele en eenvoudige website. Als we in de toekomst cookies of meettools toevoegen om te weten hoe onze site presteert en om ze te verbeteren, vallen ze onder de volgende categorieën.' },
        { h3: 'Technische of noodzakelijke cookies' },
        { p: 'Deze zorgen voor de basiswerking en de veiligheid van de website en voor het beheer van bepaalde gebruikersvoorkeuren. Ze kunnen bijvoorbeeld dienen om de keuze in een cookiebanner te onthouden of bepaalde technische functies te laten werken.' },
        { p: 'Deze cookies worden niet gebruikt om advertentieprofielen op te stellen.' },
        { h3: 'Analytische cookies en tools' },
        { p: 'Hiermee zouden we statistisch kunnen zien hoe onze website wordt gebruikt, bijvoorbeeld:' },
        { ul: [
          'Geschat aantal bezoeken.',
          'Meest bekeken pagina’s.',
          'Algemene herkomst van het verkeer.',
          'Type toestel, browser en besturingssysteem.',
          'Geschatte geografische informatie.',
          'Algemene prestaties van de pagina.',
        ] },
        { p: 'Deze informatie zou ons helpen begrijpen welke inhoud het best werkt en wat we kunnen verbeteren.' },
        { h3: 'Tools voor prestatiemeting' },
        { p: 'We zouden technische tools kunnen gebruiken om de snelheid, stabiliteit en prestaties van onze website te analyseren, om technische problemen op te sporen en de algemene surfervaring te verbeteren.' },
      ],
    },
    {
      title: '4. Analysetools die we zouden kunnen toevoegen',
      blocks: [
        { p: 'Dit deel beschrijft de tools die we overwegen. **Geen enkele is actief op de datum van dit beleid.**' },
        { h3: 'Google Analytics' },
        { p: 'Google Analytics is een webanalysedienst van Google om statistieken te verkrijgen over het gebruik van een site. Het kan eigen cookies gebruiken, zoals:' },
        { table: {
          head: ['Cookie', 'Standaardduur', 'Doel'],
          rows: [
            ['`_ga`', 'Tot 2 jaar', 'Browsers onderscheiden en helpen bij het berekenen van bezoekersstatistieken.'],
            ['`_ga_<container-id>`', 'Tot 2 jaar', 'Informatie bijhouden over de status van de Analytics-sessie.'],
          ],
        } },
        { p: 'De effectieve duur kan variëren naargelang de configuratie van Google Analytics en de beperkingen van de gebruikte browser.' },
        { p: 'Google Analytics kan informatie verzamelen zoals bezochte pagina’s, geregistreerde interacties, toestel- en browserinformatie en geschatte locatie.' },
        { p: 'We zouden deze tool niet gebruiken om bezoekers persoonlijk te identificeren of individuele advertentietracking uit te voeren. Analytische cookies zouden pas worden geactiveerd nadat je de bijbehorende toestemming hebt gegeven.' },
        { p: 'Meer informatie: [support.google.com/analytics](https://support.google.com/analytics/)' },
        { h3: 'Vercel Web Analytics' },
        { p: 'Vercel Web Analytics geeft algemene statistieken over bezoeken en prestaties van de pagina. Volgens de documentatie van Vercel gebruikt deze tool geen cookies: ze identificeert bezoeken met een identificator (hash) die wordt gegenereerd op basis van het verzoek, slechts één dag geldig is en daarna wordt gereset. Daardoor kan ze iemand niet volgen over verschillende dagen of verschillende websites heen.' },
        { p: 'Ze kan statistische informatie geven zoals:' },
        { ul: [
          'Bezoeken en bekeken pagina’s.',
          'Land of algemene locatie.',
          'Browser en besturingssysteem.',
          'Type toestel.',
          'Algemene herkomst van het verkeer.',
        ] },
        { p: 'Vercel Web Analytics is niet bedoeld om bezoekers persoonlijk te identificeren of gepersonaliseerde reclame te tonen.' },
        { p: 'Meer informatie: [vercel.com/docs/analytics](https://vercel.com/docs/analytics)' },
      ],
    },
    {
      title: '5. Cookies van derden',
      blocks: [
        { p: 'Sommige externe tools die op onze site worden gebruikt, kunnen technische of surfgegevens verwerken vanuit hun eigen diensten. In dat geval verwerken de aanbieders de informatie volgens hun eigen privacybeleid en gebruiksvoorwaarden.' },
        { p: 'Houspie gebruikt geen advertentiecookies om commerciële profielen van bezoekers op te stellen of gepersonaliseerde advertenties te tonen op basis van hun surfgedrag.' },
        { p: 'Als we in de toekomst nieuwe tools toevoegen die cookies of andere trackingtechnologieën gebruiken, passen we dit beleid aan en vragen we toestemming waar nodig.' },
      ],
    },
    {
      title: '6. Hoe kun je je voorkeuren beheren?',
      blocks: [
        { p: 'Bij je eerste bezoek toont de website een cookiebanner. Je kunt cookies die niet strikt noodzakelijk zijn even gemakkelijk aanvaarden als weigeren. Zolang je ze niet aanvaardt, wordt er geen analysetool geladen.' },
        { p: 'Je kunt je keuze op elk moment wijzigen of intrekken via de link “Cookie-instellingen” onderaan elke pagina.' },
        { p: 'Het aanvaarden van analytische cookies is optioneel. Als je ze weigert, kun je de site gewoon blijven gebruiken.' },
        { p: 'Strikt noodzakelijke cookies kunnen niet via het voorkeurensysteem worden uitgeschakeld wanneer ze onmisbaar zijn voor de werking van de site.' },
      ],
    },
    {
      title: '7. Cookies verwijderen of blokkeren in je browser',
      blocks: [
        { p: 'Je kunt cookies ook bekijken, blokkeren of verwijderen via de instellingen van je browser. Instructies vind je op de officiële pagina’s van de belangrijkste browsers:' },
        { ul: [
          '**Google Chrome:** [support.google.com/accounts/answer/32050](https://support.google.com/accounts/answer/32050)',
          '**Safari:** [support.apple.com/guide/safari](https://support.apple.com/guide/safari/)',
          '**Mozilla Firefox:** [support.mozilla.org](https://support.mozilla.org/)',
          '**Microsoft Edge:** [support.microsoft.com/microsoft-edge](https://support.microsoft.com/microsoft-edge)',
        ] },
        { p: 'Houd er rekening mee dat het blokkeren van bepaalde technische cookies de werking van sommige onderdelen van de website kan beïnvloeden.' },
      ],
    },
    {
      title: '8. Wijzigingen van dit beleid',
      blocks: [
        { p: 'Houspie kan dit cookiebeleid wijzigen wanneer nieuwe tools worden toegevoegd, de gebruikte technologieën veranderen of het moet worden aangepast aan wetswijzigingen.' },
        { p: 'De geldende versie is altijd beschikbaar op onze website en vermeldt de datum van de laatste update.' },
      ],
    },
    {
      title: '9. Contact',
      blocks: [
        { p: 'Heb je vragen over het gebruik van cookies of de verwerking van informatie op onze website? Neem dan contact met ons op:' },
        { ul: [
          '**{name}**',
          '**E-mail:** {email}',
          '**Website:** {website}',
        ] },
      ],
    },
  ],
};

export const cookies: Record<Locale, LegalDoc> = { es, en, nl };
