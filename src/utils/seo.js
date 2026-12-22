/**
 * SEO Manager para BaluarTalent & Co.
 * Gestiona dinámicamente:
 * - document.title
 * - meta description y meta keywords
 * - canonical link tag
 * - Open Graph y Twitter Cards
 * - Inyección y limpieza de datos estructurados JSON-LD (Schema.org)
 */

import { COURSES_DATA } from '../data/coursesData';

const BASE_URL = 'https://baluartalent.com';

export const generateCoursesJsonLd = () => {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Catálogo de Cursos de Capacitación Continua - BaluarTalent & Co.",
    "description": "Programas y talleres especializados en Recursos Humanos, Legislación Laboral, Seguridad Ocupacional y Liderazgo en Quito, Ecuador.",
    "url": `${BASE_URL}/cursos`,
    "itemListElement": COURSES_DATA.map((course, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Course",
        "name": course.title,
        "description": course.data40h.shortDesc,
        "provider": {
          "@type": "Organization",
          "name": "BaluarTalent & Co. Consultoría Integral",
          "sameAs": BASE_URL
        },
        "offers": [
          {
            "@type": "Offer",
            "category": "40 Horas Académicas",
            "price": "99.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": `${BASE_URL}/cursos`
          },
          {
            "@type": "Offer",
            "category": "8 Horas Intensivas",
            "price": "35.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": `${BASE_URL}/cursos`
          }
        ],
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "Online",
            "courseWorkload": "PT40H",
            "instructor": {
              "@type": "Person",
              "name": course.instructor
            }
          },
          {
            "@type": "CourseInstance",
            "courseMode": "Online",
            "courseWorkload": "PT8H",
            "instructor": {
              "@type": "Person",
              "name": course.instructor
            }
          }
        ]
      }
    }))
  };
};

export const generateIgualdadSalarialJsonLd = () => {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/capacitacion-igualdad-salarial#course`,
        "name": "Capacitación Obligatoria: Ley Orgánica de Igualdad Salarial y Acuerdo Ministerial MDT-2025-006 (Reforma MTDH-2026-049)",
        "description": "Programa corporativo de 10 a 40 horas anuales (5 ejes temáticos obligatorios) para empresas e instituciones públicas en Ecuador conforme al Acuerdo Ministerial MDT-2025-006 y su reforma MTDH-2026-049. Incluye convalidación de horas concurrentes (Art. 3.1), certificados verificables en línea y expediente listo para el reporte en el SUT (plazos 31 de enero de 2027 para 2025 y 28 de febrero de 2027 para 2026).",
        "url": `${BASE_URL}/capacitacion-igualdad-salarial`,
        "inLanguage": "es-EC",
        "educationalCredentialAwarded": "Certificado Oficial de Capacitación Continua con código único verificable en línea",
        "teaches": [
          "Derechos y obligaciones laborales de mujeres y hombres",
          "Igualdad de género y desactivación de sesgos inconscientes",
          "Erradicación de la violencia y no discriminación laboral",
          "Igualdad de oportunidades, inclusión laboral y conciliación de la vida laboral y familiar",
          "Trabajo de igual valor y auditoría técnica salarial"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Todo el personal de empresas privadas (incluyendo representante legal y miembros del directorio) y servidores del sector público en Ecuador"
        },
        "provider": {
          "@type": "Organization",
          "@id": `${BASE_URL}/#organization`,
          "name": "BaluarTalent & Co. Consultoría Integral",
          "sameAs": BASE_URL
        },
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": ["Online", "Onsite", "Blended"],
            "courseWorkload": "PT10H",
            "inLanguage": "es-EC",
            "description": "Ruta modular o complementaria de 10 a 20 horas para empresas que convalidan capacitaciones previas bajo el Art. 3.1."
          },
          {
            "@type": "CourseInstance",
            "courseMode": ["Online", "Onsite", "Blended"],
            "courseWorkload": "PT40H",
            "inLanguage": "es-EC",
            "description": "Programa integral de hasta 40 horas en modalidad virtual asincrónica 24/7, sincrónica en vivo, presencial in-company o híbrida en todo el Ecuador."
          }
        ],
        "offers": {
          "@type": "Offer",
          "category": "Capacitación Corporativa B2B",
          "availability": "https://schema.org/InStock",
          "priceCurrency": "USD",
          "url": `${BASE_URL}/capacitacion-igualdad-salarial`,
          "description": "Cotización corporativa B2B con diagnóstico de convalidación de horas (Art. 3.1) y expediente listo para el SUT."
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${BASE_URL}/capacitacion-igualdad-salarial#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Qué cambia en la práctica con el Acuerdo Ministerial MTDH-2026-049?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Vigente desde el 30 de noviembre de 2026, el MTDH-2026-049 reforma el MDT-2025-006 y deroga el MDT-2025-185: flexibiliza la carga de 40 horas fijas a un rango de 10 a 40 horas anuales, suma el eje de inclusión y conciliación laboral-familiar, habilita la convalidación de capacitaciones previas (Art. 3.1) y otorga nuevos plazos para reportar 2025 y 2026 en el SUT."
            }
          },
          {
            "@type": "Question",
            "name": "¿Quiénes deben recibir obligatoriamente la capacitación de igualdad salarial en Ecuador?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "En el sector privado aplica a todas las empresas y debe incluir al 100% de la nómina, incluyendo expresamente al representante legal y a los miembros del directorio. En el sector público y empresas públicas abarca a todos los obreros y servidores, incluida la máxima autoridad o su delegado."
            }
          },
          {
            "@type": "Question",
            "name": "¿Podemos convalidar capacitaciones que ya dictamos este año?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí. Bajo el nuevo Art. 3.1 se computan las horas de capacitación y sensibilización ya ejecutadas por Planes de Igualdad o por el Protocolo de Prevención de Discriminación, Violencia y Acoso Laboral, siempre que cubran los temas del acuerdo ministerial y cuenten con una matriz documentada de evidencias."
            }
          },
          {
            "@type": "Question",
            "name": "¿Hasta cuándo se reportan las capacitaciones de 2025 y 2026 en el SUT?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El plazo para reportar el cumplimiento del período 2025 en el SUT se amplió hasta el 31 de enero de 2027, y el correspondiente al período 2026 hasta el 28 de febrero de 2027."
            }
          },
          {
            "@type": "Question",
            "name": "¿A qué sanciones se expone la empresa si no cumple con la capacitación?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El Ministerio puede verificar el cumplimiento de oficio (Art. 9). En el sector privado constituye una infracción laboral grave (Art. 42, numeral 36 del Código del Trabajo), sancionada tras inspección conforme al Acuerdo MDT-2023-140. En el sector público (LOSEP) activa un proceso disciplinario."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué entregables recibe la empresa para respaldar el reporte en el SUT?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "BaluarTalent & Co. entrega certificados individuales con código único verificable en línea (nota mínima 70/100), informe técnico consolidado de asistencia y trazabilidad LMS (incluyendo nómina, representante legal y directorio) y matriz de respaldo y convalidación de horas concurrentes (Art. 3.1)."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BASE_URL}/capacitacion-igualdad-salarial#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Inicio",
            "item": `${BASE_URL}/`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Cursos",
            "item": `${BASE_URL}/cursos`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Capacitación Igualdad Salarial MDT-2025-006 (Reforma MTDH-2026-049)",
            "item": `${BASE_URL}/capacitacion-igualdad-salarial`
          }
        ]
      }
    ]
  };
};

const SEO_ROUTES = {
  home: {
    title: 'BaluarTalent & Co. | Consultoría RRHH, Nómina y Capacitación Igualdad Salarial en Ecuador',
    description: 'Consultora de Talento Humano en todo el Ecuador: capacitación obligatoria de Igualdad Salarial (MDT-2025-006 / Reforma MTDH-2026-049), outsourcing de nómina, asesoría jurídico-laboral y cursos certificados.',
    canonical: `${BASE_URL}/`,
    keywords: 'baluartalent, recursos humanos ecuador, consultora rrhh quito, capacitacion igualdad salarial mtdh-2026-049, acuerdo ministerial mdt-2025-006, outsourcing de nomina ecuador, asesoria laboral sut, cursos capacitacion continua',
    structuredData: null
  },
  cursos: {
    title: 'Cursos Corporativos y Capacitación Continua en Ecuador | BaluarTalent & Co.',
    description: 'Catálogo de cursos certificados (8h, 10–40h) en todo el Ecuador: Igualdad Salarial MTDH-2026-049, Talento Humano, Legislación Laboral, SST y Liderazgo en modalidad virtual, presencial o híbrida.',
    canonical: `${BASE_URL}/cursos`,
    keywords: 'cursos recursos humanos ecuador, capacitacion continua quito, curso igualdad salarial mtdh-2026-049, taller legislacion laboral ecuador, cursos seguridad ocupacional sst, cursos corporativos online',
    structuredData: generateCoursesJsonLd
  },
  'capacitacion-igualdad-salarial': {
    title: 'Capacitación Igualdad Salarial MDT-2025-006 (Reforma MTDH-2026-049) | 10 a 40 Horas SUT | BaluarTalent & Co.',
    description: 'Cumple con el Acuerdo MDT-2025-006 y la reforma MTDH-2026-049 en todo el Ecuador: 10 a 40 horas, 5 ejes obligatorios, convalidación Art. 3.1 y respaldo SUT (plazos 31 ene y 28 feb 2027). Cotiza hoy.',
    canonical: `${BASE_URL}/capacitacion-igualdad-salarial`,
    keywords: 'acuerdo ministerial mtdh-2026-049, acuerdo ministerial mdt-2025-006, capacitacion igualdad salarial ecuador, prorroga igualdad salarial sut 2027, convalidacion horas art 3.1, capacitacion 10 a 40 horas igualdad salarial, representante legal directorio igualdad salarial, infraccion grave art 42 codigo del trabajo',
    structuredData: generateIgualdadSalarialJsonLd
  },
  'verificar-certificado': {
    title: 'Verificación Oficial de Certificados | BaluarTalent & Co.',
    description: 'Sistema oficial de consulta y validación digital en tiempo real de certificados académicos emitidos por BaluarTalent & Co. Consultoría Integral en Ecuador.',
    canonical: `${BASE_URL}/verificar-certificado`,
    keywords: 'verificar certificado baluartalent, validacion certificados quito, consulta de certificados de capacitacion ecuador, certificados autenticos baluartalent',
    structuredData: null
  },
  'nuestros-lideres': {
    title: 'Nuestros Líderes y Dirección Estratégica | BaluarTalent & Co.',
    description: 'Conozca al equipo directivo y consultor de BaluarTalent & Co.: especialistas en Dirección Estratégica de Recursos Humanos, Capacitación Continua y Legislación Laboral.',
    canonical: `${BASE_URL}/nuestros-lideres`,
    keywords: 'equipo directivo baluartalent, consultores rrhh quito, especialistas en talento humano ecuador, abogados laborales quito',
    structuredData: null
  },
  'mision-vision': {
    title: 'Misión y Visión | BaluarTalent & Co. Consultoría Integral',
    description: 'Misión, visión y propósito estratégico de BaluarTalent & Co. en la transformación del talento humano en Ecuador.',
    canonical: `${BASE_URL}/mision-vision`,
    keywords: 'mision baluartalent, vision consultora talento humano ecuador',
    structuredData: null
  },
  'valores-corporativos': {
    title: 'Valores Corporativos | BaluarTalent & Co. Consultoría Integral',
    description: 'Principios éticos y valores que guían nuestra consultoría estratégica de recursos humanos en Quito, Ecuador.',
    canonical: `${BASE_URL}/valores-corporativos`,
    keywords: 'valores corporativos baluartalent, etica en recursos humanos',
    structuredData: null
  },
  'plan-de-accion': {
    title: 'Plan de Acción y Metodología | BaluarTalent & Co.',
    description: 'Conozca nuestro plan de acción y metodología estructurada para diagnosticar, optimizar y potenciar el capital humano de su empresa.',
    canonical: `${BASE_URL}/plan-de-accion`,
    keywords: 'plan de accion recursos humanos, metodologia consultoria rrhh ecuador',
    structuredData: null
  },
  'modelo-de-desarrollo': {
    title: 'Modelo de Desarrollo Organizacional | BaluarTalent & Co.',
    description: 'Modelo integral de desarrollo del talento humano para empresas en Ecuador: alineación estratégica, productividad y bienestar.',
    canonical: `${BASE_URL}/modelo-de-desarrollo`,
    keywords: 'modelo de desarrollo talento humano, desarrollo organizacional quito',
    structuredData: null
  },
  'gestion-de-nomina': {
    title: 'Gestión y Outsourcing de Nómina en Quito | BaluarTalent & Co.',
    description: 'Servicio profesional de outsourcing de nómina y administración de salarios en Ecuador: cálculo exacto, plataforma SUT, IESS y confidencialidad.',
    canonical: `${BASE_URL}/gestion-de-nomina`,
    keywords: 'outsourcing de nomina quito, gestion de sueldos ecuador, calculo de nomina iess sut, administracion de personal quito',
    structuredData: null
  },
  'asesoria-juridica-legal': {
    title: 'Asesoría Jurídica y Legal Laboral | BaluarTalent & Co.',
    description: 'Blindaje legal laboral y defensa corporativa en Ecuador: contratos de trabajo, vistos buenos, mediación extrajudicial y cumplimiento del Código del Trabajo.',
    canonical: `${BASE_URL}/asesoria-juridica-legal`,
    keywords: 'asesoria legal laboral quito, abogados laborales ecuador, visto bueno sut quito, defensa empleador codigo del trabajo',
    structuredData: null
  },
  'capacitacion-corporativa': {
    title: 'Capacitación Corporativa In-Company | BaluarTalent & Co.',
    description: 'Programas de capacitación continua diseñados a la medida para empresas en Ecuador: liderazgo, trabajo en equipo, servicio al cliente y cumplimiento SST.',
    canonical: `${BASE_URL}/capacitacion-corporativa`,
    keywords: 'capacitacion empresarial quito, cursos in company ecuador, entrenamiento de personal corporativo, capacitacion continua rrhh',
    structuredData: null
  },
  'politica-de-privacidad': {
    title: 'Política de Privacidad y Tratamiento de Datos | BaluarTalent & Co.',
    description: 'Política de privacidad, confidencialidad y tratamiento de datos personales de BaluarTalent & Co. conforme a la Ley Orgánica de Protección de Datos Personales de Ecuador.',
    canonical: `${BASE_URL}/politica-de-privacidad`,
    keywords: 'politica de privacidad baluartalent, proteccion de datos personales ecuador',
    structuredData: null
  }
};

const setMetaTag = (attrName, attrValue, content) => {
  if (typeof document === 'undefined') return;
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const setCanonicalTag = (url) => {
  if (typeof document === 'undefined') return;
  let element = document.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', url);
};

const setStructuredData = (data) => {
  if (typeof document === 'undefined') return;
  const scriptId = 'seo-dynamic-jsonld';
  let script = document.getElementById(scriptId);

  if (!data) {
    if (script) script.remove();
    return;
  }

  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const jsonContent = typeof data === 'function' ? data() : data;
  script.textContent = JSON.stringify(jsonContent, null, 2);
};

export function updateSEO(viewKey) {
  if (typeof document === 'undefined') return;
  const config = SEO_ROUTES[viewKey] || SEO_ROUTES.home;

  // 1. Title
  document.title = config.title;

  // 2. Meta Description & Keywords
  setMetaTag('name', 'description', config.description);
  if (config.keywords) {
    setMetaTag('name', 'keywords', config.keywords);
  }

  // 3. Canonical Link
  setCanonicalTag(config.canonical);

  // 4. Open Graph
  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:url', config.canonical);

  // 5. Twitter Card
  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);

  // 6. Structured Data
  setStructuredData(config.structuredData);
}
