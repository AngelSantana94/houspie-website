import type { LegalDoc } from './legal-types';
import { company } from './privacy';

export const termsEs: LegalDoc = {
  title: 'Condiciones generales',
  description: 'Condiciones generales de contratación de los servicios de Houspie: presupuestos, pagos, plazos, mantenimiento, propiedad intelectual y responsabilidad.',
  updatedLabel: 'Última actualización',
  updated: '21 de diciembre de 2026',
  back: '← Volver al inicio',
  sections: [
    {
      title: '1. Identificación y ámbito de aplicación',
      blocks: [
        { p: 'Las presentes condiciones generales regulan la prestación de servicios ofrecidos bajo el nombre comercial **Houspie**, en adelante, «Houspie».' },
        { p: 'Datos del titular:' },
        { ul: [
          '**Nombre comercial:** {name}',
          ...(company.legalForm ? [`**Forma jurídica:** ${company.legalForm}`] : []),
          '**Dirección:** {address}',
          '**Número de empresa (BCE/KBO):** {enterprise}',
          ...(company.vat ? [`**Número de IVA:** ${company.vat}`] : []),
          '**Correo electrónico:** {email}',
          '**Página web:** {website}',
        ] },
        { p: 'Estas condiciones se aplican a los servicios contratados a Houspie, salvo que exista un acuerdo particular por escrito que establezca condiciones diferentes.' },
        { p: 'Se aplican tanto a clientes profesionales como a consumidores particulares, teniendo siempre prioridad los derechos que la legislación obligatoria reconoce a los consumidores.' },
      ],
    },
    {
      title: '2. Servicios ofrecidos',
      blocks: [
        { p: 'Houspie ofrece servicios de diseño, desarrollo y soluciones digitales para empresas, profesionales y otros clientes. Entre los servicios ofrecidos se encuentran:' },
        { ul: [
          'Diseño y desarrollo de páginas web.',
          'Registro y gestión de dominios y alojamiento web.',
          'Optimización básica para motores de búsqueda (SEO).',
          'Diseño y configuración de tiendas online, incluidas tiendas Shopify.',
          'Sistemas de reservas y gestión de disponibilidad.',
          'Integraciones entre plataformas y servicios externos.',
          'Automatizaciones y soluciones basadas en inteligencia artificial.',
          'Desarrollo de software y herramientas digitales a medida.',
          'Mantenimiento y asistencia técnica de páginas web y sistemas digitales.',
        ] },
        { p: 'Las características, funcionalidades, entregables, plazos y precios de cada servicio se especificarán en la página web, presupuesto o propuesta comercial correspondiente.' },
        { p: 'La inclusión de una funcionalidad en una categoría general de servicios no implica que esté incluida automáticamente en todos los proyectos.' },
      ],
    },
    {
      title: '3. Solicitudes, presupuestos y contratación',
      blocks: [
        { p: 'El cliente puede contactar con Houspie a través de los medios disponibles en la página web, por correo electrónico u otros canales de comunicación habilitados.' },
        { p: 'Cuando sea necesario, Houspie preparará un presupuesto o propuesta que describirá el trabajo solicitado, su alcance, precio, condiciones de pago y plazo estimado.' },
        { p: 'El presupuesto tendrá una validez de **30 días naturales**, salvo que indique expresamente otro periodo.' },
        { p: 'La contratación se considerará formalizada cuando:' },
        { ol: [
          'El cliente haya aceptado expresamente el presupuesto o propuesta.',
          'Ambas partes hayan acordado las condiciones particulares del proyecto.',
          'Se haya realizado el pago inicial, cuando así se haya establecido.',
        ] },
        { p: 'La aceptación podrá realizarse mediante firma, correo electrónico u otro medio escrito que permita acreditar el acuerdo.' },
        { p: 'Las presentes condiciones deberán ponerse a disposición del cliente antes de la contratación y su aceptación deberá poder acreditarse.' },
      ],
    },
    {
      title: '4. Precios e impuestos',
      blocks: [
        { p: 'Los precios se indicarán en euros (€).' },
        { p: 'Salvo que se indique expresamente lo contrario, los precios publicados por Houspie se mostrarán sin IVA. Cuando corresponda, se aplicará el IVA conforme a la normativa fiscal vigente y al régimen aplicable a la operación.' },
        { p: 'Los presupuestos especificarán los importes, impuestos y posibles costes adicionales.' },
        { p: 'Los servicios o trabajos que no estén expresamente incluidos en el presupuesto podrán presupuestarse por separado y requerirán la aprobación del cliente antes de su realización.' },
        { p: 'Las ofertas promocionales estarán sujetas a las condiciones, fechas y limitaciones que se indiquen en cada promoción.' },
      ],
    },
    {
      title: '5. Condiciones de pago',
      blocks: [
        { p: 'Las condiciones de pago se establecerán en el presupuesto o acuerdo particular de cada proyecto.' },
        { p: 'Salvo que se acuerde otra modalidad, Houspie podrá solicitar un anticipo antes de comenzar los trabajos y el importe restante conforme a los hitos de pago establecidos en el presupuesto.' },
        { p: 'Los pagos deberán realizarse mediante los métodos indicados en la factura o comunicación de pago. El trabajo podrá comenzar una vez cumplidas las condiciones de inicio acordadas.' },
        { p: 'En caso de retraso en el pago, Houspie podrá enviar un recordatorio y, cuando la legislación aplicable lo permita, reclamar los intereses y gastos correspondientes. En los contratos con consumidores se respetarán los requisitos legales relativos a los avisos previos, plazos y límites aplicables a los recargos por impago.' },
        { p: 'En caso de impago, Houspie podrá suspender temporalmente los trabajos o servicios afectados, siempre que se cumplan los requisitos legales y contractuales aplicables y se haya comunicado previamente al cliente.' },
      ],
    },
    {
      title: '6. Diseño, desarrollo y modificaciones',
      blocks: [
        { p: 'Houspie realizará los trabajos de acuerdo con las características y el alcance aprobados por el cliente. El presupuesto determinará, cuando corresponda:' },
        { ul: [
          'Número de páginas o secciones.',
          'Diseño y funcionalidades incluidas.',
          'Adaptación a dispositivos móviles.',
          'Integraciones con servicios externos.',
          'Número de idiomas incluidos.',
          'Contenidos y productos que se cargarán inicialmente.',
          'Número de revisiones incluidas.',
          'Plazos y fases de entrega.',
        ] },
        { p: 'Las solicitudes que excedan el alcance aprobado podrán considerarse trabajos adicionales. Houspie comunicará al cliente el coste y las posibles modificaciones del plazo antes de realizar dichos trabajos, y el cliente deberá aprobar los cambios adicionales antes de que se ejecuten.' },
        { p: 'Las correcciones de errores o incumplimientos respecto al alcance contratado no se considerarán automáticamente modificaciones adicionales.' },
      ],
    },
    {
      title: '7. Obligaciones y colaboración del cliente',
      blocks: [
        { p: 'Para desarrollar correctamente un proyecto, el cliente deberá facilitar la información y los materiales necesarios. Entre ellos pueden encontrarse:' },
        { ul: [
          'Textos y descripciones.',
          'Logotipos, imágenes y elementos gráficos.',
          'Información de contacto y datos comerciales.',
          'Información sobre productos y servicios.',
          'Traducciones de los contenidos cuando corresponda.',
          'Accesos a plataformas y servicios externos.',
          'Información necesaria para configurar pagos, reservas o integraciones.',
        ] },
        { p: 'El cliente declara que dispone de los derechos y autorizaciones necesarios para utilizar los materiales que facilite a Houspie.' },
        { p: 'El cliente será responsable de la exactitud y legalidad de los contenidos e información que proporcione, así como de revisar y aprobar los textos y materiales antes de la publicación.' },
        { p: 'Los retrasos en la entrega de información, materiales o aprobaciones podrán afectar al calendario del proyecto.' },
      ],
    },
    {
      title: '8. Revisiones y aprobación del proyecto',
      blocks: [
        { p: 'Houspie podrá presentar versiones preliminares, demostraciones o propuestas visuales para que el cliente revise el resultado. El número de revisiones incluidas será el indicado en el presupuesto.' },
        { p: 'Las revisiones deberán referirse al alcance inicialmente acordado. Los cambios sustanciales de diseño, estructura o funcionalidades podrán considerarse trabajos adicionales.' },
        { p: 'Antes de la publicación, el cliente tendrá la oportunidad de revisar el proyecto y comunicar los errores o ajustes necesarios dentro del alcance contratado.' },
        { p: 'La aprobación final se realizará por escrito o mediante otro medio que permita acreditar la conformidad del cliente. La aprobación no elimina los derechos legales del cliente en caso de defectos o falta de conformidad que sean responsabilidad de Houspie.' },
      ],
    },
    {
      title: '9. Plazos de entrega',
      blocks: [
        { p: 'Los plazos de entrega se establecerán en el presupuesto o acuerdo particular. Las fechas indicadas serán estimaciones salvo que se hayan acordado expresamente como fechas vinculantes.' },
        { p: 'Los plazos podrán verse afectados por circunstancias como:' },
        { ul: [
          'Retrasos en la entrega de contenidos o materiales.',
          'Falta de respuesta o aprobación del cliente.',
          'Solicitudes de modificaciones adicionales.',
          'Problemas o interrupciones de servicios externos.',
          'Circunstancias técnicas o de fuerza mayor.',
        ] },
        { p: 'Cuando una circunstancia pueda afectar significativamente al calendario, Houspie informará al cliente y acordará, cuando corresponda, una nueva planificación.' },
      ],
    },
    {
      title: '10. Dominios, alojamiento y mantenimiento',
      blocks: [
        { p: 'Los servicios de dominio, alojamiento web, certificados SSL, actualizaciones y mantenimiento estarán incluidos únicamente cuando así se indique en el presupuesto o plan contratado.' },
        { p: 'Cuando Houspie gestione un dominio por cuenta del cliente, se establecerán las condiciones de registro, renovación, titularidad y gestión correspondientes. Salvo acuerdo diferente, el cliente será el titular del dominio registrado para su proyecto.' },
        { p: 'Los servicios de alojamiento y mantenimiento pueden depender de proveedores externos. Sus características, límites, disponibilidad y condiciones estarán sujetos al servicio contratado.' },
        { p: 'El mantenimiento no incluye automáticamente nuevas funcionalidades, rediseños completos, creación de páginas adicionales, desarrollo de software ni modificaciones importantes. Las tareas incluidas en un plan de mantenimiento se especificarán en la oferta correspondiente.' },
        { p: 'Los servicios recurrentes, sus precios, duración, renovación y condiciones de cancelación se indicarán de forma clara antes de su contratación.' },
      ],
    },
    {
      title: '11. Tiendas online y plataformas de terceros',
      blocks: [
        { p: 'Houspie puede desarrollar y configurar tiendas online utilizando plataformas externas, como Shopify. El cliente reconoce que estas plataformas son servicios independientes de Houspie y que su funcionamiento se encuentra sujeto a sus propias condiciones.' },
        { p: 'Salvo que el presupuesto indique expresamente lo contrario, no están incluidos en el precio de desarrollo:' },
        { ul: [
          'Suscripciones de Shopify u otras plataformas.',
          'Comisiones por transacción.',
          'Aplicaciones de pago.',
          'Temas, extensiones o complementos de terceros.',
          'Servicios externos de envío o pasarelas de pago.',
          'Servicios profesionales de traducción.',
          'Otros costes recurrentes de proveedores externos.',
        ] },
        { p: 'Houspie podrá ayudar a configurar las herramientas acordadas, pero no controla las decisiones comerciales, cambios de tarifas, disponibilidad o modificaciones técnicas de dichos proveedores.' },
        { p: 'El cliente será responsable de las condiciones comerciales de su tienda, sus productos, precios, impuestos, políticas de venta, envíos, devoluciones y cumplimiento de las obligaciones legales aplicables a su actividad.' },
      ],
    },
    {
      title: '12. Reservas, integraciones y automatizaciones',
      blocks: [
        { p: 'Los sistemas de reservas, calendarios, integraciones y automatizaciones se desarrollarán de acuerdo con las funcionalidades descritas en el presupuesto.' },
        { p: 'Algunas funcionalidades pueden depender de plataformas externas, API, permisos, suscripciones o servicios de terceros. Houspie no puede garantizar la disponibilidad permanente ni el funcionamiento ininterrumpido de plataformas que no controla.' },
        { p: 'Los costes de licencias, suscripciones o servicios externos se indicarán por separado cuando no estén incluidos en el presupuesto.' },
        { p: 'Los cambios realizados por terceros en sus sistemas, API o condiciones pueden requerir adaptaciones adicionales, que se presupuestarán cuando excedan el alcance contratado.' },
      ],
    },
    {
      title: '13. Software a medida e inteligencia artificial',
      blocks: [
        { p: 'Los proyectos de software a medida, portales, agentes de inteligencia artificial y otras soluciones específicas se regirán por el alcance y las especificaciones aprobadas en cada presupuesto. El presupuesto o contrato particular deberá indicar, cuando corresponda:' },
        { ul: [
          'Funcionalidades y características incluidas.',
          'Entregables del proyecto.',
          'Integraciones externas.',
          'Licencias y servicios necesarios.',
          'Condiciones de uso.',
          'Propiedad intelectual y derechos de explotación.',
          'Mantenimiento y soporte posterior.',
        ] },
        { p: 'Las soluciones basadas en inteligencia artificial pueden generar resultados inexactos o variables. Cuando se utilicen para procesos importantes, el cliente deberá establecer mecanismos de supervisión adecuados.' },
        { p: 'Houspie no garantiza que un sistema automatizado sustituya completamente la supervisión o toma de decisiones humanas.' },
      ],
    },
    {
      title: '14. Propiedad intelectual y derechos de uso',
      blocks: [
        { p: 'Los derechos sobre los elementos creados específicamente para el cliente se regularán en el presupuesto o contrato particular.' },
        { p: 'Salvo acuerdo diferente, y una vez abonado íntegramente el precio correspondiente, Houspie concederá o transmitirá al cliente los derechos de uso y explotación de los entregables específicos del proyecto en los términos acordados.' },
        { p: 'No se entenderán transmitidos automáticamente:' },
        { ul: [
          'Herramientas, bibliotecas y componentes preexistentes de Houspie.',
          'Código, sistemas o recursos reutilizables desarrollados con anterioridad.',
          'Software de terceros.',
          'Componentes de código abierto.',
          'Temas, plugins, tipografías, imágenes u otros recursos sujetos a licencias externas.',
        ] },
        { p: 'Estos elementos continuarán sujetos a sus respectivas licencias y condiciones de uso.' },
        { p: 'El cliente garantiza que tiene derecho a utilizar los materiales que entrega a Houspie y será responsable de las reclamaciones derivadas de materiales facilitados sin autorización.' },
        { p: 'Houspie podrá incluir una referencia al proyecto en su portfolio o mostrar capturas de la web desarrollada únicamente cuando exista autorización del cliente o una base legítima para hacerlo.' },
      ],
    },
    {
      title: '15. Mantenimiento, soporte y garantía',
      blocks: [
        { p: 'Las condiciones de soporte y mantenimiento dependerán del servicio contratado. Cuando exista un plan de mantenimiento, el presupuesto especificará su contenido, frecuencia, precio y condiciones.' },
        { p: 'Los errores o defectos atribuibles al trabajo realizado por Houspie se atenderán conforme al alcance contratado y a la legislación aplicable.' },
        { p: 'No se considerarán automáticamente responsabilidad de Houspie los problemas causados por:' },
        { ul: [
          'Modificaciones realizadas por el cliente o terceros sin autorización.',
          'Uso incorrecto de la plataforma.',
          'Fallos de proveedores externos.',
          'Cambios en servicios o herramientas de terceros.',
          'Problemas de seguridad o infraestructura ajenos al control de Houspie.',
        ] },
        { p: 'Esta disposición no excluye las responsabilidades legales que correspondan a Houspie ni los derechos de garantía o conformidad que puedan tener los consumidores.' },
      ],
    },
    {
      title: '16. Cancelación y resolución de proyectos',
      blocks: [
        { p: 'Las condiciones de cancelación de un proyecto se regirán por el presupuesto y el acuerdo particular, respetando siempre la legislación aplicable.' },
        { p: 'Si el cliente desea cancelar un proyecto una vez iniciado, deberá comunicarlo por escrito. Las partes determinarán el trabajo efectivamente realizado, los entregables preparados y los costes ya comprometidos.' },
        { p: 'Houspie podrá reclamar los importes correspondientes a los trabajos realizados y gastos justificables que legalmente procedan, teniendo en cuenta los pagos ya efectuados.' },
        { p: 'Si Houspie no puede continuar un proyecto por causas que le sean imputables, deberá informar al cliente y acordar una solución adecuada, que podrá incluir la subsanación, la entrega de los trabajos realizados o, cuando corresponda, la devolución de cantidades por servicios no prestados.' },
        { p: 'En caso de incumplimiento contractual grave, la parte afectada podrá solicitar la resolución del contrato conforme a la legislación aplicable.' },
        { p: 'Los derechos legales de desistimiento de los consumidores se mantienen en todos los casos en que sean aplicables.' },
      ],
    },
    {
      title: '17. Responsabilidad',
      blocks: [
        { p: 'Houspie prestará sus servicios con diligencia profesional y de acuerdo con las características y condiciones acordadas.' },
        { p: 'Houspie no será responsable de daños derivados exclusivamente de circunstancias ajenas a su control, como fallos de proveedores externos, interrupciones de servicios de terceros o uso incorrecto de las soluciones por parte del cliente.' },
        { p: 'El cliente será responsable de la gestión de su actividad, de los contenidos que publique, de las transacciones que realice y del cumplimiento de las obligaciones legales correspondientes a su negocio.' },
        { p: 'Ninguna disposición de estas condiciones pretende excluir o limitar responsabilidades que legalmente no puedan excluirse o limitarse, incluyendo las derivadas de dolo, culpa grave cuando corresponda, incumplimientos de obligaciones esenciales o derechos irrenunciables de los consumidores.' },
      ],
    },
    {
      title: '18. Protección de datos y confidencialidad',
      blocks: [
        { p: 'Houspie tratará los datos personales de acuerdo con su Política de Privacidad y la normativa de protección de datos aplicable.' },
        { p: 'Cuando Houspie trate datos personales por cuenta de un cliente durante la prestación de un servicio, las partes formalizarán el correspondiente acuerdo de tratamiento de datos cuando sea necesario.' },
        { p: 'Ambas partes se comprometen a tratar como confidencial la información no pública recibida durante el desarrollo de un proyecto, salvo que exista obligación legal de comunicarla o autorización de la otra parte.' },
      ],
    },
    {
      title: '19. Fuerza mayor',
      blocks: [
        { p: 'Ninguna de las partes será responsable por retrasos o incumplimientos derivados de circunstancias imprevisibles o fuera de su control razonable, siempre que dichas circunstancias cumplan los requisitos legales de fuerza mayor.' },
        { p: 'La parte afectada deberá informar a la otra tan pronto como sea razonablemente posible y adoptar medidas razonables para limitar sus consecuencias.' },
        { p: 'Si la situación se prolonga y hace imposible la ejecución del contrato, las partes podrán acordar su modificación o resolución conforme a la legislación aplicable.' },
      ],
    },
    {
      title: '20. Modificaciones de las condiciones generales',
      blocks: [
        { p: 'Houspie podrá actualizar estas condiciones para reflejar cambios en sus servicios o en la legislación aplicable. La versión vigente estará disponible en la página web de Houspie.' },
        { p: 'Las modificaciones no alterarán retroactivamente los contratos ya formalizados, salvo que exista una base legal o un acuerdo válido que lo permita.' },
        { p: 'Para nuevos proyectos, se aplicará la versión puesta a disposición del cliente antes de la contratación.' },
      ],
    },
    {
      title: '21. Legislación aplicable y resolución de conflictos',
      blocks: [
        { p: 'Estas condiciones se regirán por la legislación belga, sin perjuicio de las normas imperativas de protección de consumidores que puedan resultar aplicables.' },
        { p: 'Las partes procurarán resolver de buena fe cualquier desacuerdo relacionado con la interpretación o ejecución de un contrato.' },
        { p: 'Cuando no sea posible alcanzar una solución amistosa, el conflicto podrá someterse a los tribunales competentes conforme a las normas legales de competencia judicial.' },
        { p: 'En los contratos con consumidores, esta cláusula no limitará el derecho del consumidor a acudir a los tribunales que le correspondan legalmente ni a beneficiarse de las normas imperativas de protección aplicables.' },
      ],
    },
    {
      title: '22. Contacto',
      blocks: [
        { p: 'Para cualquier pregunta relacionada con estas condiciones generales o con los servicios de Houspie, puedes contactar con nosotros:' },
        { ul: [
          '**{name}**',
          '**Dirección:** {address}',
          '**Correo electrónico:** {email}',
          '**Página web:** {website}',
        ] },
      ],
    },
  ],
};
