import type { LegalDoc } from './legal-types';
import { company } from './privacy';

export const termsNl: LegalDoc = {
  title: 'Algemene voorwaarden',
  description: 'Algemene voorwaarden voor het afnemen van de diensten van Houspie: offertes, betaling, termijnen, onderhoud, intellectuele eigendom en aansprakelijkheid.',
  updatedLabel: 'Laatst bijgewerkt',
  updated: '21 december 2026',
  back: '← Terug naar home',
  sections: [
    {
      title: '1. Identificatie en toepassingsgebied',
      blocks: [
        { p: 'Deze algemene voorwaarden regelen de dienstverlening onder de handelsnaam **Houspie** (hierna “Houspie”).' },
        { p: 'Gegevens van de dienstverlener:' },
        { ul: [
          '**Handelsnaam:** {name}',
          ...(company.legalForm ? [`**Rechtsvorm:** ${company.legalForm}`] : []),
          '**Adres:** {address}',
          '**Ondernemingsnummer (KBO):** {enterprise}',
          ...(company.vat ? [`**btw-nummer:** ${company.vat}`] : []),
          '**E-mail:** {email}',
          '**Website:** {website}',
        ] },
        { p: 'Deze voorwaarden zijn van toepassing op de diensten die bij Houspie worden afgenomen, tenzij een specifieke schriftelijke overeenkomst andere voorwaarden bepaalt.' },
        { p: 'Ze gelden zowel voor professionele klanten als voor particuliere consumenten, waarbij de rechten die de dwingende wetgeving aan consumenten toekent altijd voorrang hebben.' },
      ],
    },
    {
      title: '2. Aangeboden diensten',
      blocks: [
        { p: 'Houspie biedt ontwerp-, ontwikkelings- en digitale oplossingen aan voor bedrijven, zelfstandigen en andere klanten. Tot de aangeboden diensten behoren:' },
        { ul: [
          'Ontwerp en ontwikkeling van websites.',
          'Registratie en beheer van domeinnamen en webhosting.',
          'Basisoptimalisatie voor zoekmachines (SEO).',
          'Ontwerp en configuratie van webshops, waaronder Shopify-webshops.',
          'Boekingssystemen en beheer van beschikbaarheid.',
          'Koppelingen tussen platformen en externe diensten.',
          'Automatiseringen en oplossingen op basis van artificiële intelligentie.',
          'Ontwikkeling van software en digitale tools op maat.',
          'Onderhoud en technische ondersteuning van websites en digitale systemen.',
        ] },
        { p: 'De kenmerken, functionaliteiten, op te leveren onderdelen, termijnen en prijzen van elke dienst worden vermeld op de website, in de betreffende offerte of in het commerciële voorstel.' },
        { p: 'Dat een functionaliteit onder een algemene categorie van diensten valt, betekent niet dat ze automatisch in elk project is inbegrepen.' },
      ],
    },
    {
      title: '3. Aanvragen, offertes en totstandkoming',
      blocks: [
        { p: 'De klant kan contact opnemen met Houspie via de middelen die op de website beschikbaar zijn, per e-mail of via andere voorziene communicatiekanalen.' },
        { p: 'Waar nodig stelt Houspie een offerte of voorstel op waarin het gevraagde werk, de omvang, de prijs, de betalingsvoorwaarden en de geschatte termijn worden beschreven.' },
        { p: 'Een offerte is **30 kalenderdagen** geldig, tenzij ze uitdrukkelijk een andere termijn vermeldt.' },
        { p: 'De overeenkomst komt tot stand wanneer:' },
        { ol: [
          'De klant de offerte of het voorstel uitdrukkelijk heeft aanvaard.',
          'Beide partijen de bijzondere voorwaarden van het project zijn overeengekomen.',
          'De eerste betaling is gedaan, wanneer dat zo is bepaald.',
        ] },
        { p: 'De aanvaarding kan gebeuren via handtekening, e-mail of een ander schriftelijk middel waarmee de overeenkomst kan worden aangetoond.' },
        { p: 'Deze voorwaarden moeten vóór het sluiten van de overeenkomst ter beschikking van de klant worden gesteld, en de aanvaarding ervan moet kunnen worden aangetoond.' },
      ],
    },
    {
      title: '4. Prijzen en belastingen',
      blocks: [
        { p: 'Prijzen worden uitgedrukt in euro (€).' },
        { p: 'Tenzij uitdrukkelijk anders vermeld, worden de door Houspie gepubliceerde prijzen getoond exclusief btw. Waar van toepassing wordt btw aangerekend volgens de geldende fiscale regels en het stelsel dat op de verrichting van toepassing is.' },
        { p: 'Offertes vermelden de bedragen, belastingen en eventuele bijkomende kosten.' },
        { p: 'Diensten of werken die niet uitdrukkelijk in de offerte zijn opgenomen, kunnen afzonderlijk worden geofferteerd en vereisen de goedkeuring van de klant voordat ze worden uitgevoerd.' },
        { p: 'Promotionele aanbiedingen zijn onderworpen aan de voorwaarden, data en beperkingen die bij elke promotie worden vermeld.' },
      ],
    },
    {
      title: '5. Betalingsvoorwaarden',
      blocks: [
        { p: 'De betalingsvoorwaarden worden vastgelegd in de offerte of de bijzondere overeenkomst van elk project.' },
        { p: 'Tenzij een andere regeling is overeengekomen, kan Houspie een voorschot vragen voordat de werkzaamheden beginnen en het resterende bedrag volgens de betalingsmijlpalen in de offerte.' },
        { p: 'Betalingen moeten gebeuren met de betaalmiddelen die op de factuur of in de betalingsmelding staan. Het werk kan beginnen zodra aan de overeengekomen startvoorwaarden is voldaan.' },
        { p: 'Bij laattijdige betaling kan Houspie een herinnering sturen en, waar de toepasselijke wetgeving dat toelaat, de bijhorende intresten en kosten vorderen. Bij overeenkomsten met consumenten worden de wettelijke vereisten inzake voorafgaande aanmaningen, termijnen en grenzen voor vergoedingen bij wanbetaling gerespecteerd.' },
        { p: 'Bij niet-betaling kan Houspie de betrokken werken of diensten tijdelijk opschorten, op voorwaarde dat de toepasselijke wettelijke en contractuele vereisten zijn vervuld en de klant daarvan vooraf op de hoogte is gebracht.' },
      ],
    },
    {
      title: '6. Ontwerp, ontwikkeling en wijzigingen',
      blocks: [
        { p: 'Houspie voert de werken uit volgens de kenmerken en de omvang die de klant heeft goedgekeurd. De offerte bepaalt, waar van toepassing:' },
        { ul: [
          'Aantal pagina’s of secties.',
          'Inbegrepen ontwerp en functionaliteiten.',
          'Aanpassing aan mobiele toestellen.',
          'Koppelingen met externe diensten.',
          'Aantal inbegrepen talen.',
          'Inhoud en producten die initieel worden geladen.',
          'Aantal inbegrepen herzieningen.',
          'Termijnen en leveringsfasen.',
        ] },
        { p: 'Verzoeken die de goedgekeurde omvang overschrijden, kunnen als bijkomende werken worden beschouwd. Houspie deelt de klant de kosten en eventuele wijzigingen van de termijn mee voordat deze werken worden uitgevoerd, en de klant moet de bijkomende wijzigingen goedkeuren voordat ze worden uitgevoerd.' },
        { p: 'Het verbeteren van fouten of van tekortkomingen ten opzichte van de overeengekomen omvang wordt niet automatisch als bijkomende wijziging beschouwd.' },
      ],
    },
    {
      title: '7. Verplichtingen en medewerking van de klant',
      blocks: [
        { p: 'Om een project goed te kunnen uitvoeren, moet de klant de nodige informatie en materialen aanleveren. Hiertoe kunnen behoren:' },
        { ul: [
          'Teksten en beschrijvingen.',
          'Logo’s, afbeeldingen en grafische elementen.',
          'Contactgegevens en bedrijfsgegevens.',
          'Informatie over producten en diensten.',
          'Vertalingen van de inhoud, waar van toepassing.',
          'Toegang tot externe platformen en diensten.',
          'Informatie die nodig is om betalingen, boekingen of koppelingen in te stellen.',
        ] },
        { p: 'De klant verklaart over de rechten en toelatingen te beschikken die nodig zijn om de materialen te gebruiken die hij aan Houspie bezorgt.' },
        { p: 'De klant is verantwoordelijk voor de juistheid en wettigheid van de inhoud en informatie die hij aanlevert, en voor het nakijken en goedkeuren van teksten en materialen vóór de publicatie.' },
        { p: 'Vertragingen bij het aanleveren van informatie, materialen of goedkeuringen kunnen de planning van het project beïnvloeden.' },
      ],
    },
    {
      title: '8. Herzieningen en goedkeuring van het project',
      blocks: [
        { p: 'Houspie kan voorlopige versies, demonstraties of visuele voorstellen voorleggen zodat de klant het resultaat kan nakijken. Het aantal inbegrepen herzieningen is dat uit de offerte.' },
        { p: 'Herzieningen moeten betrekking hebben op de oorspronkelijk overeengekomen omvang. Ingrijpende wijzigingen aan ontwerp, structuur of functionaliteiten kunnen als bijkomende werken worden beschouwd.' },
        { p: 'Vóór de publicatie krijgt de klant de gelegenheid het project na te kijken en eventuele fouten of nodige aanpassingen binnen de overeengekomen omvang door te geven.' },
        { p: 'De definitieve goedkeuring gebeurt schriftelijk of via een ander middel waarmee de instemming van de klant kan worden aangetoond. De goedkeuring doet geen afbreuk aan de wettelijke rechten van de klant bij gebreken of non-conformiteit waarvoor Houspie verantwoordelijk is.' },
      ],
    },
    {
      title: '9. Leveringstermijnen',
      blocks: [
        { p: 'De leveringstermijnen worden vastgelegd in de offerte of de bijzondere overeenkomst. De vermelde data zijn schattingen, tenzij ze uitdrukkelijk als bindende data zijn overeengekomen.' },
        { p: 'De termijnen kunnen worden beïnvloed door omstandigheden zoals:' },
        { ul: [
          'Vertragingen bij het aanleveren van inhoud of materialen.',
          'Gebrek aan antwoord of goedkeuring van de klant.',
          'Verzoeken om bijkomende wijzigingen.',
          'Problemen of onderbrekingen bij externe diensten.',
          'Technische omstandigheden of overmacht.',
        ] },
        { p: 'Wanneer een omstandigheid de planning aanzienlijk kan beïnvloeden, informeert Houspie de klant en maakt waar nodig een nieuwe planning met hem af.' },
      ],
    },
    {
      title: '10. Domeinnamen, hosting en onderhoud',
      blocks: [
        { p: 'Diensten voor domeinnaam, webhosting, SSL-certificaten, updates en onderhoud zijn alleen inbegrepen wanneer dat in de offerte of het afgenomen plan staat.' },
        { p: 'Wanneer Houspie een domeinnaam beheert namens de klant, worden de voorwaarden voor registratie, verlenging, eigendom en beheer vastgelegd. Tenzij anders overeengekomen is de klant de houder van de domeinnaam die voor zijn project is geregistreerd.' },
        { p: 'Hosting- en onderhoudsdiensten kunnen afhangen van externe dienstverleners. Hun kenmerken, beperkingen, beschikbaarheid en voorwaarden zijn onderworpen aan de afgenomen dienst.' },
        { p: 'Onderhoud omvat niet automatisch nieuwe functionaliteiten, volledige herontwerpen, het aanmaken van extra pagina’s, softwareontwikkeling of ingrijpende wijzigingen. De taken die in een onderhoudsplan zijn inbegrepen, worden in de betreffende offerte gespecificeerd.' },
        { p: 'Terugkerende diensten, hun prijzen, duur, verlenging en annuleringsvoorwaarden worden duidelijk vermeld voordat ze worden afgenomen.' },
      ],
    },
    {
      title: '11. Webshops en platformen van derden',
      blocks: [
        { p: 'Houspie kan webshops ontwikkelen en configureren met externe platformen zoals Shopify. De klant erkent dat deze platformen diensten zijn die onafhankelijk zijn van Houspie en dat hun werking onderworpen is aan hun eigen voorwaarden.' },
        { p: 'Tenzij de offerte uitdrukkelijk anders vermeldt, zijn de volgende zaken niet in de ontwikkelingsprijs inbegrepen:' },
        { ul: [
          'Abonnementen op Shopify of andere platformen.',
          'Transactiekosten.',
          'Betaalapps.',
          'Thema’s, extensies of aanvullingen van derden.',
          'Externe verzenddiensten of betaalproviders.',
          'Professionele vertaaldiensten.',
          'Andere terugkerende kosten van externe dienstverleners.',
        ] },
        { p: 'Houspie kan helpen bij het configureren van de overeengekomen tools, maar heeft geen controle over de commerciële beslissingen, tariefwijzigingen, beschikbaarheid of technische wijzigingen van die aanbieders.' },
        { p: 'De klant is verantwoordelijk voor de commerciële voorwaarden van zijn webshop, zijn producten, prijzen, belastingen, verkoopbeleid, verzending, retours en de naleving van de wettelijke verplichtingen die voor zijn activiteit gelden.' },
      ],
    },
    {
      title: '12. Boekingen, koppelingen en automatiseringen',
      blocks: [
        { p: 'Boekingssystemen, kalenders, koppelingen en automatiseringen worden ontwikkeld volgens de functionaliteiten die in de offerte zijn beschreven.' },
        { p: 'Sommige functionaliteiten kunnen afhangen van externe platformen, API’s, toestemmingen, abonnementen of diensten van derden. Houspie kan de permanente beschikbaarheid of ononderbroken werking van platformen die ze niet controleert niet garanderen.' },
        { p: 'De kosten van licenties, abonnementen of externe diensten worden afzonderlijk vermeld wanneer ze niet in de offerte zijn inbegrepen.' },
        { p: 'Wijzigingen die derden aanbrengen in hun systemen, API’s of voorwaarden kunnen bijkomende aanpassingen vereisen, die worden geofferteerd wanneer ze de overeengekomen omvang overschrijden.' },
      ],
    },
    {
      title: '13. Software op maat en artificiële intelligentie',
      blocks: [
        { p: 'Projecten voor software op maat, portalen, AI-agents en andere specifieke oplossingen worden beheerst door de omvang en de specificaties die in elke offerte zijn goedgekeurd. De offerte of de bijzondere overeenkomst moet, waar van toepassing, vermelden:' },
        { ul: [
          'Inbegrepen functionaliteiten en kenmerken.',
          'Op te leveren onderdelen van het project.',
          'Externe koppelingen.',
          'Nodige licenties en diensten.',
          'Gebruiksvoorwaarden.',
          'Intellectuele eigendom en exploitatierechten.',
          'Latere onderhoud en ondersteuning.',
        ] },
        { p: 'Oplossingen op basis van artificiële intelligentie kunnen onnauwkeurige of wisselende resultaten geven. Wanneer ze voor belangrijke processen worden gebruikt, moet de klant passende toezichtsmechanismen instellen.' },
        { p: 'Houspie garandeert niet dat een geautomatiseerd systeem menselijk toezicht of menselijke besluitvorming volledig vervangt.' },
      ],
    },
    {
      title: '14. Intellectuele eigendom en gebruiksrechten',
      blocks: [
        { p: 'De rechten op elementen die specifiek voor de klant zijn gemaakt, worden geregeld in de offerte of de bijzondere overeenkomst.' },
        { p: 'Tenzij anders overeengekomen en nadat de overeenkomstige prijs volledig is betaald, verleent of draagt Houspie aan de klant de gebruiks- en exploitatierechten over van de specifieke op te leveren onderdelen van het project, onder de overeengekomen voorwaarden.' },
        { p: 'Niet automatisch overgedragen worden:' },
        { ul: [
          'Reeds bestaande tools, bibliotheken en componenten van Houspie.',
          'Herbruikbare code, systemen of middelen die eerder zijn ontwikkeld.',
          'Software van derden.',
          'Open-sourcecomponenten.',
          'Thema’s, plug-ins, lettertypes, afbeeldingen of andere middelen die onder externe licenties vallen.',
        ] },
        { p: 'Deze elementen blijven onderworpen aan hun respectieve licenties en gebruiksvoorwaarden.' },
        { p: 'De klant garandeert dat hij het recht heeft de materialen te gebruiken die hij aan Houspie bezorgt en is verantwoordelijk voor claims die voortvloeien uit materialen die zonder toelating zijn aangeleverd.' },
        { p: 'Houspie mag het project vermelden in zijn portfolio of schermafbeeldingen van de ontwikkelde website tonen, uitsluitend wanneer de klant daarvoor toestemming heeft gegeven of er een legitieme grond voor bestaat.' },
      ],
    },
    {
      title: '15. Onderhoud, ondersteuning en garantie',
      blocks: [
        { p: 'De voorwaarden voor ondersteuning en onderhoud hangen af van de afgenomen dienst. Wanneer er een onderhoudsplan is, vermeldt de offerte de inhoud, frequentie, prijs en voorwaarden ervan.' },
        { p: 'Fouten of gebreken die aan het door Houspie uitgevoerde werk te wijten zijn, worden behandeld volgens de overeengekomen omvang en de toepasselijke wetgeving.' },
        { p: 'Problemen veroorzaakt door het volgende zijn niet automatisch de verantwoordelijkheid van Houspie:' },
        { ul: [
          'Wijzigingen door de klant of derden zonder toelating.',
          'Onjuist gebruik van het platform.',
          'Storingen bij externe dienstverleners.',
          'Wijzigingen in diensten of tools van derden.',
          'Beveiligings- of infrastructuurproblemen buiten de controle van Houspie.',
        ] },
        { p: 'Deze bepaling sluit de wettelijke verantwoordelijkheden van Houspie niet uit, noch de garantie- of conformiteitsrechten die consumenten kunnen hebben.' },
      ],
    },
    {
      title: '16. Annulering en beëindiging van projecten',
      blocks: [
        { p: 'De voorwaarden voor het annuleren van een project worden geregeld door de offerte en de bijzondere overeenkomst, met inachtneming van de toepasselijke wetgeving.' },
        { p: 'Als de klant een project wil annuleren nadat het is begonnen, moet hij dat schriftelijk meedelen. De partijen bepalen het werk dat daadwerkelijk is uitgevoerd, de voorbereide op te leveren onderdelen en de reeds aangegane kosten.' },
        { p: 'Houspie kan de bedragen vorderen die overeenstemmen met de uitgevoerde werken en de verantwoorde kosten waarop wettelijk recht bestaat, rekening houdend met de reeds gedane betalingen.' },
        { p: 'Als Houspie een project niet kan voortzetten om redenen die haar toe te rekenen zijn, moet ze de klant informeren en een passende oplossing overeenkomen, die kan bestaan uit herstel, de oplevering van het uitgevoerde werk of, waar van toepassing, de terugbetaling van bedragen voor niet geleverde diensten.' },
        { p: 'Bij een ernstige contractuele tekortkoming kan de benadeelde partij de ontbinding van de overeenkomst vragen volgens de toepasselijke wetgeving.' },
        { p: 'De wettelijke herroepingsrechten van consumenten blijven behouden in alle gevallen waarin ze van toepassing zijn.' },
      ],
    },
    {
      title: '17. Aansprakelijkheid',
      blocks: [
        { p: 'Houspie levert haar diensten met professionele zorg en overeenkomstig de afgesproken kenmerken en voorwaarden.' },
        { p: 'Houspie is niet aansprakelijk voor schade die uitsluitend voortvloeit uit omstandigheden buiten haar controle, zoals storingen bij externe dienstverleners, onderbrekingen van diensten van derden of onjuist gebruik van de oplossingen door de klant.' },
        { p: 'De klant is verantwoordelijk voor het beheer van zijn activiteit, de inhoud die hij publiceert, de transacties die hij uitvoert en de naleving van de wettelijke verplichtingen die voor zijn bedrijf gelden.' },
        { p: 'Geen enkele bepaling van deze voorwaarden beoogt aansprakelijkheid uit te sluiten of te beperken die wettelijk niet kan worden uitgesloten of beperkt, waaronder aansprakelijkheid voor opzet, in voorkomend geval zware fout, schending van essentiële verplichtingen of onvervreemdbare rechten van consumenten.' },
      ],
    },
    {
      title: '18. Gegevensbescherming en vertrouwelijkheid',
      blocks: [
        { p: 'Houspie verwerkt persoonsgegevens overeenkomstig haar Privacybeleid en de toepasselijke regelgeving inzake gegevensbescherming.' },
        { p: 'Wanneer Houspie bij het leveren van een dienst persoonsgegevens verwerkt in opdracht van een klant, sluiten de partijen waar nodig de bijhorende verwerkersovereenkomst.' },
        { p: 'Beide partijen verbinden zich ertoe niet-openbare informatie die tijdens een project wordt ontvangen vertrouwelijk te behandelen, tenzij er een wettelijke verplichting bestaat om ze mee te delen of de andere partij daarvoor toestemming geeft.' },
      ],
    },
    {
      title: '19. Overmacht',
      blocks: [
        { p: 'Geen van beide partijen is aansprakelijk voor vertragingen of tekortkomingen die voortvloeien uit onvoorzienbare omstandigheden buiten haar redelijke controle, op voorwaarde dat die omstandigheden voldoen aan de wettelijke vereisten van overmacht.' },
        { p: 'De getroffen partij moet de andere partij zo snel als redelijkerwijs mogelijk informeren en redelijke maatregelen nemen om de gevolgen te beperken.' },
        { p: 'Als de situatie aanhoudt en de uitvoering van de overeenkomst onmogelijk maakt, kunnen de partijen overeenkomen ze te wijzigen of te beëindigen volgens de toepasselijke wetgeving.' },
      ],
    },
    {
      title: '20. Wijzigingen van de algemene voorwaarden',
      blocks: [
        { p: 'Houspie kan deze voorwaarden bijwerken om wijzigingen in haar diensten of in de toepasselijke wetgeving weer te geven. De geldende versie is beschikbaar op de website van Houspie.' },
        { p: 'Wijzigingen veranderen reeds gesloten overeenkomsten niet met terugwerkende kracht, tenzij een wettelijke grond of een geldige overeenkomst dat toelaat.' },
        { p: 'Voor nieuwe projecten geldt de versie die vóór het sluiten van de overeenkomst ter beschikking van de klant is gesteld.' },
      ],
    },
    {
      title: '21. Toepasselijk recht en geschillenbeslechting',
      blocks: [
        { p: 'Deze voorwaarden worden beheerst door het Belgisch recht, onverminderd de dwingende regels inzake consumentenbescherming die van toepassing kunnen zijn.' },
        { p: 'De partijen proberen te goeder trouw elk geschil over de interpretatie of uitvoering van een overeenkomst op te lossen.' },
        { p: 'Wanneer een minnelijke oplossing niet mogelijk is, kan het geschil worden voorgelegd aan de bevoegde rechtbanken volgens de wettelijke regels inzake rechterlijke bevoegdheid.' },
        { p: 'Bij overeenkomsten met consumenten beperkt deze clausule het recht van de consument niet om zich te wenden tot de rechtbanken waarvoor hij wettelijk bevoegd is, noch om te genieten van de toepasselijke dwingende beschermingsregels.' },
      ],
    },
    {
      title: '22. Contact',
      blocks: [
        { p: 'Voor elke vraag over deze algemene voorwaarden of over de diensten van Houspie kun je contact met ons opnemen:' },
        { ul: [
          '**{name}**',
          '**Adres:** {address}',
          '**E-mail:** {email}',
          '**Website:** {website}',
        ] },
      ],
    },
  ],
};
