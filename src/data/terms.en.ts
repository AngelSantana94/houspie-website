import type { LegalDoc } from './legal-types';
import { company } from './privacy';

export const termsEn: LegalDoc = {
  title: 'General terms and conditions',
  description: 'General terms for hiring Houspie’s services: quotes, payment, deadlines, maintenance, intellectual property and liability.',
  updatedLabel: 'Last updated',
  updated: '21 December 2026',
  back: '← Back to home',
  sections: [
    {
      title: '1. Identification and scope',
      blocks: [
        { p: 'These general terms and conditions govern the provision of services offered under the trade name **Houspie** (“Houspie”).' },
        { p: 'Owner details:' },
        { ul: [
          '**Trade name:** {name}',
          ...(company.legalForm ? [`**Legal form:** ${company.legalForm}`] : []),
          '**Address:** {address}',
          '**Company number (BCE/KBO):** {enterprise}',
          ...(company.vat ? [`**VAT number:** ${company.vat}`] : []),
          '**Email:** {email}',
          '**Website:** {website}',
        ] },
        { p: 'These terms apply to services hired from Houspie, unless a specific written agreement sets different conditions.' },
        { p: 'They apply to both business customers and individual consumers, and the rights that mandatory law gives consumers always take priority.' },
      ],
    },
    {
      title: '2. Services offered',
      blocks: [
        { p: 'Houspie offers design, development and digital solutions for companies, professionals and other customers. The services offered include:' },
        { ul: [
          'Website design and development.',
          'Domain registration and management, and web hosting.',
          'Basic search engine optimisation (SEO).',
          'Design and setup of online shops, including Shopify stores.',
          'Booking systems and availability management.',
          'Integrations between platforms and external services.',
          'Automation and artificial intelligence based solutions.',
          'Development of custom software and digital tools.',
          'Maintenance and technical support for websites and digital systems.',
        ] },
        { p: 'The features, functionality, deliverables, deadlines and prices of each service will be specified on the website, in the relevant quote or in the commercial proposal.' },
        { p: 'Including a feature in a general category of services does not mean it is automatically included in every project.' },
      ],
    },
    {
      title: '3. Requests, quotes and hiring',
      blocks: [
        { p: 'The customer can contact Houspie through the means available on the website, by email or through other communication channels provided.' },
        { p: 'Where necessary, Houspie will prepare a quote or proposal describing the requested work, its scope, price, payment terms and estimated timeline.' },
        { p: 'A quote is valid for **30 calendar days**, unless it expressly states a different period.' },
        { p: 'The engagement is considered formalised when:' },
        { ol: [
          'The customer has expressly accepted the quote or proposal.',
          'Both parties have agreed the specific terms of the project.',
          'The initial payment has been made, where so established.',
        ] },
        { p: 'Acceptance may be given by signature, email or any other written means that can prove the agreement.' },
        { p: 'These terms must be made available to the customer before hiring, and their acceptance must be provable.' },
      ],
    },
    {
      title: '4. Prices and taxes',
      blocks: [
        { p: 'Prices are stated in euros (€).' },
        { p: 'Unless expressly stated otherwise, the prices published by Houspie are shown excluding VAT. Where applicable, VAT will be charged under current tax rules and the regime applicable to the transaction.' },
        { p: 'Quotes will specify the amounts, taxes and any additional costs.' },
        { p: 'Services or work not expressly included in the quote may be quoted separately and need the customer’s approval before they are carried out.' },
        { p: 'Promotional offers are subject to the conditions, dates and limits stated in each promotion.' },
      ],
    },
    {
      title: '5. Payment terms',
      blocks: [
        { p: 'Payment terms will be set out in the quote or specific agreement for each project.' },
        { p: 'Unless another arrangement is agreed, Houspie may ask for an advance payment before starting work and for the remaining amount according to the payment milestones set out in the quote.' },
        { p: 'Payments must be made by the methods stated on the invoice or payment notice. Work may start once the agreed start conditions have been met.' },
        { p: 'In case of late payment, Houspie may send a reminder and, where the applicable law allows, claim the corresponding interest and costs. In contracts with consumers, the legal requirements on prior notices, deadlines and limits on late-payment charges will be respected.' },
        { p: 'In case of non-payment, Houspie may temporarily suspend the affected work or services, provided the applicable legal and contractual requirements are met and the customer has been notified beforehand.' },
      ],
    },
    {
      title: '6. Design, development and changes',
      blocks: [
        { p: 'Houspie will carry out the work in line with the features and scope approved by the customer. The quote will specify, where relevant:' },
        { ul: [
          'Number of pages or sections.',
          'Design and features included.',
          'Adaptation to mobile devices.',
          'Integrations with external services.',
          'Number of languages included.',
          'Content and products to be loaded initially.',
          'Number of revisions included.',
          'Deadlines and delivery phases.',
        ] },
        { p: 'Requests that go beyond the approved scope may be treated as additional work. Houspie will tell the customer the cost and any change to the timeline before carrying out that work, and the customer must approve the additional changes before they are carried out.' },
        { p: 'Corrections of errors or non-compliance with the contracted scope are not automatically considered additional changes.' },
      ],
    },
    {
      title: '7. Customer obligations and cooperation',
      blocks: [
        { p: 'To carry out a project properly, the customer must provide the necessary information and materials. These may include:' },
        { ul: [
          'Texts and descriptions.',
          'Logos, images and graphic elements.',
          'Contact details and business information.',
          'Information about products and services.',
          'Translations of the content, where applicable.',
          'Access to external platforms and services.',
          'Information needed to set up payments, bookings or integrations.',
        ] },
        { p: 'The customer declares that they hold the rights and authorisations needed to use the materials they provide to Houspie.' },
        { p: 'The customer is responsible for the accuracy and lawfulness of the content and information they provide, and for reviewing and approving texts and materials before publication.' },
        { p: 'Delays in delivering information, materials or approvals may affect the project schedule.' },
      ],
    },
    {
      title: '8. Reviews and project approval',
      blocks: [
        { p: 'Houspie may present preliminary versions, demonstrations or visual proposals so the customer can review the result. The number of revisions included is the one stated in the quote.' },
        { p: 'Revisions must relate to the scope originally agreed. Substantial changes to design, structure or functionality may be treated as additional work.' },
        { p: 'Before publication, the customer will have the opportunity to review the project and report any errors or adjustments needed within the contracted scope.' },
        { p: 'Final approval will be given in writing or by another means that can prove the customer’s agreement. Approval does not remove the customer’s legal rights in case of defects or non-conformity for which Houspie is responsible.' },
      ],
    },
    {
      title: '9. Delivery times',
      blocks: [
        { p: 'Delivery times will be set out in the quote or specific agreement. The dates given are estimates unless expressly agreed as binding dates.' },
        { p: 'Deadlines may be affected by circumstances such as:' },
        { ul: [
          'Delays in providing content or materials.',
          'Lack of response or approval from the customer.',
          'Requests for additional changes.',
          'Problems or interruptions in external services.',
          'Technical circumstances or force majeure.',
        ] },
        { p: 'When a circumstance may significantly affect the schedule, Houspie will inform the customer and, where appropriate, agree a new plan.' },
      ],
    },
    {
      title: '10. Domains, hosting and maintenance',
      blocks: [
        { p: 'Domain, web hosting, SSL certificate, update and maintenance services are included only when so stated in the quote or plan hired.' },
        { p: 'When Houspie manages a domain on the customer’s behalf, the relevant conditions for registration, renewal, ownership and management will be set out. Unless otherwise agreed, the customer will be the owner of the domain registered for their project.' },
        { p: 'Hosting and maintenance services may depend on external providers. Their features, limits, availability and conditions are subject to the service hired.' },
        { p: 'Maintenance does not automatically include new features, complete redesigns, creation of additional pages, software development or major changes. The tasks included in a maintenance plan will be specified in the relevant offer.' },
        { p: 'Recurring services, their prices, duration, renewal and cancellation terms will be stated clearly before they are hired.' },
      ],
    },
    {
      title: '11. Online shops and third-party platforms',
      blocks: [
        { p: 'Houspie may develop and set up online shops using external platforms such as Shopify. The customer acknowledges that these platforms are services independent of Houspie and that their operation is subject to their own terms.' },
        { p: 'Unless the quote expressly states otherwise, the following are not included in the development price:' },
        { ul: [
          'Shopify or other platform subscriptions.',
          'Transaction fees.',
          'Payment apps.',
          'Third-party themes, extensions or add-ons.',
          'External shipping services or payment gateways.',
          'Professional translation services.',
          'Other recurring costs from external providers.',
        ] },
        { p: 'Houspie may help set up the agreed tools, but does not control the commercial decisions, price changes, availability or technical changes of those providers.' },
        { p: 'The customer is responsible for the commercial terms of their shop, their products, prices, taxes, sales policies, shipping, returns and compliance with the legal obligations applicable to their business.' },
      ],
    },
    {
      title: '12. Bookings, integrations and automation',
      blocks: [
        { p: 'Booking systems, calendars, integrations and automations will be developed in line with the features described in the quote.' },
        { p: 'Some features may depend on external platforms, APIs, permissions, subscriptions or third-party services. Houspie cannot guarantee the permanent availability or uninterrupted operation of platforms it does not control.' },
        { p: 'The costs of licences, subscriptions or external services will be stated separately when not included in the quote.' },
        { p: 'Changes made by third parties to their systems, APIs or terms may require additional adaptations, which will be quoted when they go beyond the contracted scope.' },
      ],
    },
    {
      title: '13. Custom software and artificial intelligence',
      blocks: [
        { p: 'Custom software projects, portals, artificial intelligence agents and other specific solutions are governed by the scope and specifications approved in each quote. The quote or specific contract should state, where relevant:' },
        { ul: [
          'Features and characteristics included.',
          'Project deliverables.',
          'External integrations.',
          'Necessary licences and services.',
          'Terms of use.',
          'Intellectual property and exploitation rights.',
          'Subsequent maintenance and support.',
        ] },
        { p: 'Solutions based on artificial intelligence may produce inaccurate or variable results. When they are used for important processes, the customer must put appropriate supervision mechanisms in place.' },
        { p: 'Houspie does not guarantee that an automated system will fully replace human supervision or decision-making.' },
      ],
    },
    {
      title: '14. Intellectual property and rights of use',
      blocks: [
        { p: 'Rights over elements created specifically for the customer will be governed by the quote or specific contract.' },
        { p: 'Unless otherwise agreed, and once the corresponding price has been paid in full, Houspie will grant or transfer to the customer the rights of use and exploitation of the project’s specific deliverables on the terms agreed.' },
        { p: 'The following are not automatically transferred:' },
        { ul: [
          'Houspie’s pre-existing tools, libraries and components.',
          'Reusable code, systems or resources developed previously.',
          'Third-party software.',
          'Open-source components.',
          'Themes, plugins, fonts, images or other resources subject to external licences.',
        ] },
        { p: 'These elements remain subject to their respective licences and terms of use.' },
        { p: 'The customer guarantees that they have the right to use the materials they give to Houspie and will be responsible for claims arising from materials provided without authorisation.' },
        { p: 'Houspie may include a reference to the project in its portfolio or show screenshots of the website it developed only where the customer has authorised it or there is a legitimate basis to do so.' },
      ],
    },
    {
      title: '15. Maintenance, support and warranty',
      blocks: [
        { p: 'Support and maintenance terms depend on the service hired. Where there is a maintenance plan, the quote will specify its content, frequency, price and conditions.' },
        { p: 'Errors or defects attributable to the work done by Houspie will be dealt with in line with the contracted scope and the applicable law.' },
        { p: 'Problems caused by the following are not automatically Houspie’s responsibility:' },
        { ul: [
          'Changes made by the customer or third parties without authorisation.',
          'Incorrect use of the platform.',
          'Failures of external providers.',
          'Changes to third-party services or tools.',
          'Security or infrastructure problems outside Houspie’s control.',
        ] },
        { p: 'This provision does not exclude Houspie’s legal responsibilities or any warranty or conformity rights that consumers may have.' },
      ],
    },
    {
      title: '16. Cancellation and termination of projects',
      blocks: [
        { p: 'The terms for cancelling a project are governed by the quote and the specific agreement, always respecting the applicable law.' },
        { p: 'If the customer wishes to cancel a project once it has started, they must notify Houspie in writing. The parties will determine the work actually done, the deliverables prepared and the costs already committed.' },
        { p: 'Houspie may claim the amounts corresponding to the work done and justifiable expenses that are legally due, taking into account the payments already made.' },
        { p: 'If Houspie cannot continue a project for reasons attributable to it, it must inform the customer and agree an appropriate solution, which may include remedying the problem, delivering the work done or, where appropriate, refunding amounts for services not provided.' },
        { p: 'In case of serious breach of contract, the affected party may request termination of the contract under the applicable law.' },
        { p: 'Consumers’ legal rights of withdrawal remain in all cases where they apply.' },
      ],
    },
    {
      title: '17. Liability',
      blocks: [
        { p: 'Houspie will provide its services with professional diligence and in line with the characteristics and conditions agreed.' },
        { p: 'Houspie will not be liable for damage arising solely from circumstances beyond its control, such as failures of external providers, interruptions of third-party services or incorrect use of the solutions by the customer.' },
        { p: 'The customer is responsible for managing their business, the content they publish, the transactions they carry out and compliance with the legal obligations of their business.' },
        { p: 'Nothing in these terms is intended to exclude or limit liability that cannot legally be excluded or limited, including liability arising from wilful misconduct, gross negligence where applicable, breaches of essential obligations or consumers’ non-waivable rights.' },
      ],
    },
    {
      title: '18. Data protection and confidentiality',
      blocks: [
        { p: 'Houspie will process personal data in accordance with its Privacy Policy and the applicable data protection rules.' },
        { p: 'When Houspie processes personal data on behalf of a customer while providing a service, the parties will sign the relevant data processing agreement where necessary.' },
        { p: 'Both parties undertake to treat as confidential any non-public information received during a project, unless there is a legal obligation to disclose it or the other party has authorised it.' },
      ],
    },
    {
      title: '19. Force majeure',
      blocks: [
        { p: 'Neither party will be liable for delays or non-performance resulting from unforeseeable circumstances beyond its reasonable control, provided those circumstances meet the legal requirements of force majeure.' },
        { p: 'The affected party must inform the other as soon as reasonably possible and take reasonable steps to limit the consequences.' },
        { p: 'If the situation continues and makes performance of the contract impossible, the parties may agree to amend or terminate it under the applicable law.' },
      ],
    },
    {
      title: '20. Changes to the general terms',
      blocks: [
        { p: 'Houspie may update these terms to reflect changes in its services or in the applicable law. The current version will be available on Houspie’s website.' },
        { p: 'Changes will not retroactively alter contracts already formalised, unless there is a legal basis or a valid agreement that allows it.' },
        { p: 'For new projects, the version made available to the customer before hiring will apply.' },
      ],
    },
    {
      title: '21. Applicable law and dispute resolution',
      blocks: [
        { p: 'These terms are governed by Belgian law, without prejudice to any mandatory consumer protection rules that may apply.' },
        { p: 'The parties will try in good faith to resolve any disagreement relating to the interpretation or performance of a contract.' },
        { p: 'Where an amicable solution cannot be reached, the dispute may be brought before the competent courts under the legal rules on jurisdiction.' },
        { p: 'In contracts with consumers, this clause does not limit the consumer’s right to go to the courts to which they are legally entitled or to benefit from the mandatory protection rules that apply.' },
      ],
    },
    {
      title: '22. Contact',
      blocks: [
        { p: 'For any question about these general terms or about Houspie’s services, you can contact us:' },
        { ul: [
          '**{name}**',
          '**Address:** {address}',
          '**Email:** {email}',
          '**Website:** {website}',
        ] },
      ],
    },
  ],
};
