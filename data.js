const projects=[
{id:"soc",category:"seguridad",label:"Blue Team / SOC",title:"Operaciones SOC y detección",symbol:"SOC",summary:"Análisis de eventos, hardening y respuesta técnica a incidentes.",tags:["Wazuh","SIEM","Threat hunting"],context:"La visibilidad de eventos de seguridad es fundamental para detectar anomalías y orientar una investigación técnica.",work:["Integración y análisis de registros de sistemas y controles de seguridad.","Revisión de alertas, actividad anómala y exposición a vulnerabilidades.","Aplicación de hardening y medidas técnicas de mitigación."],focus:"Unificar el análisis defensivo con una comprensión práctica de cómo pueden fallar los sistemas."},
{id:"respaldo",category:"infraestructura",label:"Infrastructure",title:"Arquitectura de respaldos y recuperación",symbol:"S3",summary:"Repositorios de objetos, respaldos empresariales y continuidad operativa.",tags:["Veeam","S3"],context:"La protección de datos requiere respaldos recuperables, retención adecuada y controles que reduzcan el riesgo de alteración.",work:["Administración de repositorios compatibles con S3 y sistemas de respaldo empresarial.","Configuración de acceso, versionado y políticas de almacenamiento.","Diagnóstico de sesiones de respaldo y procesos de recuperación de servicios."],focus:"Diseñar operaciones de respaldo a partir de disponibilidad, integridad y recuperación verificable."},
{id:"fullstack",category:"software",label:"Software engineering",title:"Aplicaciones empresariales y APIs",symbol:"{ }",summary:"Desarrollo de servicios backend y experiencias frontend integradas.",tags:["Java","Spring Boot","Angular"],context:"Las plataformas internas necesitan flujos funcionales confiables, validaciones y una integración mantenible entre interfaz, servicios y datos.",work:["Desarrollo de servicios backend y lógica de negocio con Java y Spring Boot.","Construcción de componentes frontend en TypeScript y Angular.","Integración con APIs y bases de datos; pruebas funcionales y revisión de código."],focus:"Conectar la calidad del software con el diseño de controles y la seguridad de aplicaciones."},
{id:"network",category:"seguridad",label:"Blue Team / Network security",title:"Segmentación y acceso seguro",symbol:"VPN",summary:"Políticas de acceso, redes aisladas y conectividad remota.",tags:["Firewall","VLAN","VPN"],context:"Un diseño de red debe restringir el acceso a los recursos necesarios sin interrumpir la operación.",work:["Administración de políticas de seguridad perimetral y segmentación lógica.","Configuración y diagnóstico de túneles VPN y resolución de acceso a servicios.","Revisión de flujos de red, exposición y conectividad."],focus:"Reducir superficie de ataque mediante segmentación, mínimo privilegio y controles de acceso."},
{id:"endpoint",category:"seguridad",label:"Blue Team / Endpoint & Email",title:"Protección de endpoint y correo",symbol:"EDR",summary:"Investigación de alertas, amenazas en equipos y anomalías de correo.",tags:["Sophos","SentinelOne","EDR","Email Security"],context:"Los endpoints y el correo son puntos de exposición que requieren controles preventivos y análisis de actividad sospechosa.",work:["Administración de soluciones de protección de endpoints y seguridad del correo electrónico.","Revisión de alertas de malware, comportamientos anómalos, suplantación y phishing.","Análisis y documentación de hallazgos, medidas de contención y seguimiento técnico."],focus:"Relacionar la telemetría de seguridad con la actividad observada y reducir el riesgo mediante acciones de mitigación."},
{id:"ir",category:"seguridad",label:"Blue Team / Incident response",title:"Investigación y respuesta a incidentes",symbol:"IR",summary:"Triaging, análisis de evidencias y medidas de contención.",tags:["Incident response","Threat hunting","Hardening"],context:"Responder a incidentes requiere establecer el alcance de la actividad anómala, preservar información y contener riesgos antes de normalizar la operación.",work:["Revisión de eventos de sistemas, procesos y registros de seguridad durante investigaciones.","Evaluación de actividad sospechosa y acciones técnicas de contención y endurecimiento.","Seguimiento de controles, vulnerabilidades y medidas correctivas."],focus:"Convertir los hallazgos técnicos en acciones de contención y mejora defensiva, sin exponer información confidencial."},
{id:"virtual",category:"infraestructura",label:"Virtualization",title:"Infraestructura virtualizada",symbol:"VM",summary:"Servidores, almacenamiento, virtualización y continuidad de servicios.",tags:["VMware","vSAN","Linux"],context:"La virtualización permite consolidar servicios, pero requiere atención a disponibilidad, redes, almacenamiento y capacidad.",work:["Administración de entornos virtualizados y servidores Linux y Windows.","Diagnóstico de configuración, conectividad y almacenamiento.","Evaluación de migraciones y validación operativa de servicios."],focus:"Comprender las dependencias entre aplicaciones, máquinas virtuales y plataformas físicas."},
{id:"automation",category:"software",label:"Automation",title:"Automatización de tareas técnicas",symbol:"PY",summary:"Scripts y flujos para validar, procesar y consultar información.",tags:["Python","REST API","Testing"],context:"Las tareas técnicas repetitivas se vuelven más reproducibles cuando se automatizan con entradas, validaciones y salidas claras.",work:["Consumo de APIs y procesamiento de información mediante Python.","Automatización de comprobaciones y generación de reportes.","Integración de pruebas y validaciones en flujos de trabajo técnicos."],focus:"Reducir trabajo manual repetitivo y facilitar la revisión de los resultados."},
{id:"lab",category:"red-team",label:"Red Team / Security research",title:"Laboratorio de seguridad ofensiva",symbol:"LAB",summary:"Entornos aislados para investigar configuraciones y seguridad web.",tags:["OWASP","Burp Suite","Nmap"],context:"Un laboratorio controlado permite analizar comportamientos y validar hipótesis sin afectar entornos productivos. Debido a la naturaleza privada de parte de la infraestructura, se reservan los derechos de los proyectos y no se publican código, configuraciones ni datos internos.",work:["Creación de máquinas virtuales, servicios y escenarios de red aislados.","Práctica de análisis de exposición, seguridad web y reconocimiento en entornos autorizados.","Experimentación con controles defensivos y endurecimiento de sistemas."],focus:"Desarrollar habilidades ofensivas de forma controlada y traducir hallazgos en medidas defensivas."},
{id:"linux",category:"laboratorio",label:"Personal environment",title:"Linux y compartimentalización",symbol:">_",summary:"Entornos de trabajo personalizados y separación de contextos.",tags:["Arch Linux","i3","Qubes OS","Whonix"],context:"El entorno de trabajo personal es un espacio de experimentación para aprender sobre sistemas, privacidad y productividad técnica.",work:["Personalización de Linux, gestores de ventanas y herramientas de terminal.","Práctica de compartimentalización y aislamiento de entornos con Qubes OS y Whonix.","Experimentación con scripting y workflows locales."],focus:"Mantener un entorno flexible que permita comprender y controlar las herramientas utilizadas."}
];
const roles=[
{period:"MAR 2023 — ACTUALIDAD",company:"Synnet",title:"Ciberseguridad, infraestructura y desarrollo",details:["Jefatura de TI y SOC Manager en 2026: liderazgo de operaciones Blue Team, análisis de incidentes y seguimiento de controles.","Administración de controles de seguridad, redes, servidores y virtualización.","Gestión de respaldos, recuperación, análisis de incidentes y automatización técnica."]},
{period:"ENE 2022 — MAR 2023",company:"CAPREPA",title:"Desarrollo Full Stack / QA",details:["Servicios backend con Java y Spring Boot; frontend con TypeScript y Angular.","Integración con APIs y MySQL, pruebas y revisión funcional de módulos."]},
{period:"JUN 2019 — ENE 2022",company:"Flamingo Casino",title:"Técnico en sistemas",details:["Soporte y mantenimiento de infraestructura tecnológica, terminales y equipos de cómputo.","Diagnóstico de conectividad, cableado y redes."]},
{period:"MAR 2018 — MAY 2019",company:"Circus Casino CLN",title:"Técnico en sistemas",details:["Mantenimiento de equipos, nodos de red, terminales y sistemas audiovisuales."]}
];
const stack=[["Blue Team / Security operations",["Wazuh","SIEM","Fortinet","Sophos","SentinelOne","EDR","Threat hunting","Incident response","Email Security","Hardening"]],["Infraestructura",["VMware","vSAN","Veeam","Repositorios S3","Linux","Windows Server","VLAN","VPN","Docker"]],["Desarrollo",["Python","Java","Spring Boot","TypeScript","Angular","PHP","MySQL","REST APIs","Git"]],["Red Team aplicado y laboratorio",["OWASP Top 10","Burp Suite","Nmap","Arch Linux","i3","Qubes OS","Whonix"]]];


const publicEvidence={
  "soc": [
    "a471-event-triage",
    "Normalización de eventos Windows/Wazuh y correlación de alertas."
  ],
  "respaldo": [
    "a471-infra-assurance",
    "Verificación SHA-256 de una restauración sintética. No sustituye pruebas reales de Veeam/S3."
  ],
  "fullstack": [
    "a471-case-console",
    "API, base SQLite e interfaz web de gestión de casos. Demostración Python/JavaScript; no una implementación Spring Boot/Angular."
  ],
  "network": [
    "a471-infra-assurance",
    "Simulación de políticas de segmentación y flujos permitidos y denegados."
  ],
  "endpoint": [
    "a471-security-reporting",
    "Consolidación de alertas de endpoint y correo con deduplicación y seguimiento de estado."
  ],
  "ir": [
    "a471-event-triage",
    "Triage de señales de revisión sobre registros sintéticos."
  ],
  "virtual": [
    "a471-infra-assurance",
    "Validación de capacidad y asignación de recursos en inventarios de laboratorio."
  ],
  "automation": [
    "a471-security-reporting",
    "Procesamiento y reportes mensuales automatizados con pruebas."
  ],
  "lab": [
    "a471-web-posture",
    "Evaluación autorizada de cabeceras HTTP y revisión de configuraciones en laboratorio."
  ],
  "linux": [
    "a471-linux-baseline",
    "Comprobación de parámetros Linux de solo lectura y diseño de compartimentalización; Qubes/Whonix requieren pruebas independientes."
  ]
};
