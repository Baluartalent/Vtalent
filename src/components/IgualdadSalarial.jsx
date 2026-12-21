export default function IgualdadSalarial({ onOpenContact }) {
  const whatsappMessage = encodeURIComponent(
    'Hola BaluarTalent & Co., deseo solicitar asesoría y una cotización corporativa para la Capacitación Obligatoria de Igualdad Salarial (Acuerdo Ministerial MDT-2025-006 - Reforma MTDH-2026-049) y el reporte en el SUT para nuestra empresa.'
  );

  const comparisonRows = [
    {
      aspect: 'Carga horaria anual',
      before: 'Al menos 40 horas fijas anuales.',
      after: 'Mínimo 10 y máximo 40 horas anuales, según planificación.'
    },
    {
      aspect: 'Modalidades',
      before: 'Presencial, virtual o mixta.',
      after: 'Continua, virtual, presencial o híbrida; sincrónica o asincrónica.'
    },
    {
      aspect: 'Temas obligatorios (Art. 3)',
      before: 'Cuatro ejes temáticos (derechos laborales, género, violencia y trabajo de igual valor).',
      after: 'Cinco literales: se agrega el literal d) (igualdad de oportunidades, inclusión laboral y conciliación laboral-familiar) y trabajo de igual valor pasa al literal e).'
    },
    {
      aspect: 'Capacitación concurrente',
      before: 'No estaba regulada.',
      after: 'Nuevo Art. 3.1: se computan horas ejecutadas por Planes de Igualdad y Protocolos de Prevención de Acoso si cubren los literales a), b), c) y d).'
    },
    {
      aspect: 'Sanción por incumplimiento (Art. 6)',
      before: 'Remisión general a la normativa vigente.',
      after: 'Código del Trabajo: infracción grave (Art. 42, num. 36), sancionada conforme al MDT-2023-140. Sector público (LOSEP): proceso disciplinario.'
    },
    {
      aspect: 'Verificación y certificación (Art. 9)',
      before: 'Solo por postulación del empleador.',
      after: 'El Ministerio puede verificar de oficio. El Director Regional de Trabajo y Servicio Público emite la certificación.'
    },
    {
      aspect: 'Plazos de reporte en el SUT',
      before: 'Plazo especial hasta el 30 de noviembre de 2026 (MDT-2025-185, derogado).',
      after: 'Período 2025: hasta el 31 de enero de 2027. Período 2026: hasta el 28 de febrero de 2027.'
    }
  ];

  const modules = [
    {
      number: 'Módulo 1 · Literal a)',
      tag: 'Actualizado',
      title: 'Derechos y Obligaciones Laborales de Mujeres y Hombres',
      objective: 'Comprender la Ley Orgánica para la Igualdad Salarial, el Acuerdo MDT-2025-006 y la reforma MTDH-2026-049.',
      desc: 'Marco constitucional y legal vigente, Convenios OIT 100 y 111, incorporación expresa de obligaciones laborales de mujeres y hombres, carga horaria de 10 a 40 horas, responsabilidades del representante legal y directorio, y proceso de reporte en el SUT.'
    },
    {
      number: 'Módulo 2 · Literal b)',
      tag: 'Eje Obligatorio',
      title: 'Igualdad de Género y Desactivación de Sesgos Inconscientes',
      objective: 'Identificar estereotipos y sesgos inconscientes que impactan la equidad salarial y el desarrollo profesional.',
      desc: 'Diagnóstico de la brecha salarial en Ecuador, segregación horizontal y vertical (techo de cristal), sesgos en selección, evaluación del desempeño, ascensos y asignación de complementos o bonos.'
    },
    {
      number: 'Módulo 3 · Literal c)',
      tag: 'Convalidable Art. 3.1',
      title: 'Erradicación de la Violencia y No Discriminación Laboral',
      objective: 'Prevenir y abordar conductas de acoso y discriminación aplicando los protocolos vigentes del Ministerio.',
      desc: 'Tipificación de violencia y acoso por razones de género (Convenio 190 OIT), articulación con el Protocolo de Prevención de la Discriminación, Violencia y Acoso Laboral, canales seguros de denuncia interna y medidas de protección sin represalias.'
    },
    {
      number: 'Módulo 4 · Literal d)',
      tag: 'Nuevo en MTDH-2026-049',
      isNew: true,
      title: 'Igualdad de Oportunidades, Inclusión Laboral y Conciliación Laboral-Familiar',
      objective: 'Implementar prácticas de inclusión y organización del trabajo que aseguren oportunidades equitativas sin barreras familiares.',
      desc: 'Tema nuevo obligatorio del Art. 3 literal d): comunicación y asignación equitativa de oportunidades, inclusión laboral efectiva, corresponsabilidad y esquemas de conciliación entre la vida laboral y familiar.'
    },
    {
      number: 'Módulo 5 · Literal e)',
      tag: 'Reubicado al Literal e)',
      title: 'Trabajo de Igual Valor y Auditoría Técnica Salarial',
      objective: 'Aplicar criterios técnicos objetivos para valorar puestos según sus funciones y garantizar transparencia retributiva.',
      desc: 'Principio de trabajo de igual valor conforme a la naturaleza de las funciones del personal, factores objetivos de valoración (competencias, esfuerzo, responsabilidad y condiciones), bandas salariales neutrales y evaluación final (mín. 70/100).'
    }
  ];

  const employerChecklist = [
    'Confirmar si la empresa ya reportó en el SUT las acciones del año 2025; si aún no lo hace, ejecutar y cargar respaldos hasta el 31 de enero de 2027.',
    'Planificar y ejecutar el programa del año 2026 (entre 10 y 40 horas) para reportarlo en el SUT hasta el 28 de febrero de 2027.',
    'Incorporar el nuevo literal d) (igualdad de oportunidades, inclusión laboral y conciliación laboral-familiar) y actualizar las referencias al trabajo de igual valor como literal e).',
    'Documentar una matriz de horas concurrentes (Art. 3.1) si se convalidan horas previas y verificar que el representante legal y los miembros del directorio consten en los registros.'
  ];

  const timelineSteps = [
    {
      step: '01',
      title: 'Auditoría de Horas & Matriz Art. 3.1',
      desc: 'Revisamos capacitaciones previas de 2025 y 2026 (Planes de Igualdad y Prevención de Acoso) para documentar la matriz de convalidación y censamos al 100% del personal, representante legal y directorio.',
      tag: 'Convalidación'
    },
    {
      step: '02',
      title: 'Diseño Curricular Flexible (10 a 40 Horas)',
      desc: 'Estructuramos el programa integral de 40 horas o la ruta complementaria desde 10 horas cubriendo los 5 literales (a–e) del nuevo Art. 3 en modalidad virtual, presencial o híbrida.',
      tag: 'Planificación'
    },
    {
      step: '03',
      title: 'Ejecución Metodología ERCA 24/7',
      desc: 'Formación continua e interactiva con trazabilidad automática de asistencia y evaluaciones en plataforma LMS, casos prácticos y acompañamiento de consultores legales senior.',
      tag: 'Formación Activa'
    },
    {
      step: '04',
      title: 'Expediente Auditable & Reporte en el SUT',
      desc: 'Evaluación final (≥ 70/100), certificados individuales verificables en línea y carpeta técnica lista para el SUT y verificación de oficio (Art. 9) ante el Director Regional de Trabajo.',
      tag: 'Blindaje Legal'
    }
  ];

  const faqs = [
    {
      q: '¿Qué cambia exactamente con el Acuerdo Ministerial Nro. MTDH-2026-049?',
      a: 'Suscrito el 30 de noviembre de 2026 y vigente desde su suscripción, el MTDH-2026-049 reforma el MDT-2025-006 y deroga el MDT-2025-185. No elimina la obligación de capacitar: reemplaza el bloque fijo de 40 horas por un rango de 10 a 40 horas anuales, añade el nuevo literal d) (igualdad de oportunidades, inclusión laboral y conciliación laboral-familiar), crea el Art. 3.1 para convalidar horas previas, tipifica la infracción grave (Art. 6), faculta la verificación de oficio (Art. 9) y amplía los plazos de reporte en el SUT.'
    },
    {
      q: '¿Quiénes están obligados en el sector privado y en el sector público?',
      a: 'En el sector privado aplica a todas las empresas a través de su unidad de Talento Humano y abarca a todos los trabajadores, incluyendo expresamente al representante legal y a los miembros del directorio (10 a 40 horas según planificación interna). En el sector público y empresas públicas la máxima autoridad o su delegado capacita a todos los obreros y servidores, incluida la propia autoridad, conforme al Plan Anual de Capacitación aprobado por el Ministerio.'
    },
    {
      q: '¿Cómo funciona la convalidación de horas concurrentes (nuevo Artículo 3.1)?',
      a: 'Las horas de capacitación y sensibilización ya dictadas por otras obligaciones legales —incluidos los Planes de Igualdad y el Protocolo de Prevención de la Discriminación, Violencia y Acoso Laboral— se computan para cumplir el Art. 3 siempre que aborden los literales a), b), c) y d). No se exige repetir contenidos ya acreditados para el mismo período y mismas personas, pero es indispensable contar con una matriz documentada que relacione cada actividad con el literal cubierto, período, asistentes y evidencias.'
    },
    {
      q: '¿Conviene quedarse en 10 horas o ejecutar un programa más amplio?',
      a: 'La norma establece 10 horas como mínimo y 40 horas como máximo anual, siempre que alcancen para cubrir los cinco literales del nuevo Art. 3. Quedarse en 10 horas repartidas entre cinco ejes suele dejar poco margen para casos prácticos y evidencias sólidas si la empresa no convalida horas previas. En BaluarTalent & Co. te ayudamos a elegir la carga óptima (10, 20 o 40 horas) según tu tamaño, turnos y capacitaciones previas.'
    },
    {
      q: '¿Cuáles son los nuevos plazos de reporte en el SUT?',
      a: 'Las disposiciones transitorias del MTDH-2026-049 amplían los plazos en el Sistema Único de Trabajo (SUT): el cumplimiento correspondiente al año 2025 se reporta hasta el 31 de enero de 2027, y el cumplimiento del año 2026 se reporta hasta el 28 de febrero de 2027. El anterior plazo del 30 de noviembre de 2026 (MDT-2025-185) quedó derogado.'
    },
    {
      q: '¿Cuál es la sanción por incumplir y cómo opera la verificación de oficio?',
      a: 'Según el nuevo Art. 6, para empleadores bajo el Código del Trabajo la falta de capacitación constituye una infracción grave (por inobservar el Art. 42, numeral 36 del Código del Trabajo), verificable en inspección laboral y sancionada conforme al Acuerdo Ministerial MDT-2023-140 o norma vigente. En el sector público (LOSEP), se notifica a la máxima autoridad para iniciar proceso disciplinario. Además, el Art. 9 faculta al Ministerio a verificar el cumplimiento de oficio y emitir la certificación a través del Director Regional de Trabajo y Servicio Público.'
    },
    {
      q: '¿Qué entregables y certificados recibe la empresa para respaldar la carga en el SUT?',
      a: 'Entregamos: 1) Certificados individuales con código único verificable en línea y respaldo normativo (MDT-2025-006 / Reforma MTDH-2026-049) para cada participante aprobado (nota mínima 70/100), 2) Informe técnico consolidado de gestión, asistencia y trazabilidad LMS incluyendo nómina, representante legal y directorio, y 3) Matriz de correspondencia por literales (a–e) y horas concurrentes (Art. 3.1) lista para auditorías.'
    }
  ];

  return (
    <div className="subpage-wrapper igualdad-salarial-page">
      {/* 1. HERO BANNER PRINCIPAL */}
      <header className="subpage-header igualdad-header">
        <div className="courses-header-dim" aria-hidden="true"></div>
        <div className="bg-blob blob-purple" aria-hidden="true" style={{ top: '-10%', right: '5%', opacity: 0.25 }}></div>
        <div className="bg-blob blob-cyan" aria-hidden="true" style={{ bottom: '-15%', left: '0%', opacity: 0.2 }}></div>

        <div className="container">
          <nav className="breadcrumbs" aria-label="Ruta de navegación">
            <a href="/">Inicio</a> <span aria-hidden="true">&gt;</span>{' '}
            <a href="/cursos">Cursos</a> <span aria-hidden="true">&gt;</span>{' '}
            <span className="current" aria-current="page">Capacitación Igualdad Salarial MDT-2025-006 (Reforma MTDH-2026-049)</span>
          </nav>

          <div className="igualdad-hero-grid">
            <div className="igualdad-hero-info">
              <div className="igualdad-urgent-pill">
                <span className="urgent-badge-icon" aria-hidden="true">📢</span>
                <span className="urgent-badge-text">
                  REFORMA VIGENTE MTDH-2026-049 &bull; <strong>PRÓRROGA SUT: 31 ENE 2027 (2025) Y 28 FEB 2027 (2026)</strong>
                </span>
              </div>

              <h1 className="igualdad-hero-title" style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff', background: 'none' }}>
                Ley Orgánica de Igualdad Salarial y Acuerdo Ministerial MDT-2025-006 (Reforma MTDH-2026-049)
              </h1>

              <p className="igualdad-hero-lead">
                El <strong>Acuerdo Ministerial MTDH-2026-049</strong> (vigente desde el 30 de noviembre de 2026) reorganizó la capacitación obligatoria: pasa de 40 horas fijas a un rango anual de{' '}
                <strong>10 a 40 horas</strong>, incorpora un <strong>quinto eje obligatorio (literal d)</strong>, permite{' '}
                <strong>convalidar horas previas (Art. 3.1)</strong> y amplía los plazos de reporte en el SUT hasta el{' '}
                <strong><time dateTime="2027-01-31">31 de enero de 2027</time></strong> (2025) y{' '}
                <strong><time dateTime="2027-02-28">28 de febrero de 2027</time></strong> (2026).
              </p>

              {/* Badges de especificaciones clave */}
              <div className="igualdad-specs-grid">
                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">⏳</span>
                  <div>
                    <strong>De 10 a 40 horas anuales</strong>
                    <span>Presencial, virtual o híbrida</span>
                  </div>
                </div>

                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">📚</span>
                  <div>
                    <strong>5 ejes obligatorios (Art. 3)</strong>
                    <span>Incluye nuevo literal d) de conciliación</span>
                  </div>
                </div>

                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">🔄</span>
                  <div>
                    <strong>Convalidación (Art. 3.1)</strong>
                    <span>Suman Planes de Igualdad y Acoso</span>
                  </div>
                </div>

                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">👥</span>
                  <div>
                    <strong>100% personal y directivos</strong>
                    <span>Incluye rep. legal y directorio</span>
                  </div>
                </div>
              </div>

              {/* Acciones principales B2B */}
              <div className="igualdad-hero-cta-group">
                <a
                  href="mailto:info@baluartalent.com?subject=Solicitud%20de%20Asesor%C3%ADa%20y%20Cotizaci%C3%B3n%20B2B%20-%20Igualdad%20Salarial%20MDT-2025-006%20Reforma%20MTDH-2026-049"
                  className="btn-primary-glow btn-lg igualdad-cta-btn"
                >
                  Solicitar Asesoría &amp; Cotización B2B <span aria-hidden="true">💼</span>
                </a>

                <a
                  href={`https://wa.me/593964196795?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-glow btn-lg igualdad-wa-btn"
                >
                  Hablar por WhatsApp <span aria-hidden="true">💬</span>
                </a>
              </div>
            </div>

            {/* Tarjeta Visual de Respaldo */}
            <div className="igualdad-hero-card">
              <div className="hero-card-image-wrap">
                <img
                  src="/courses/igualdad_salarial.jpg"
                  alt="Capacitación Obligatoria Ley de Igualdad Salarial Ecuador MDT-2025-006 Reforma MTDH-2026-049"
                  className="hero-card-img"
                  width="480"
                  height="280"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="hero-card-badge-overlay">
                  <span><span aria-hidden="true">🏢</span> Programa Corporativo In-Company, Virtual &amp; Híbrido</span>
                </div>
              </div>

              <div className="hero-card-body">
                <div className="hero-card-deadline-box">
                  <div className="deadline-box-header">
                    <span className="deadline-alert-icon" aria-hidden="true">📅</span>
                    <div>
                      <strong>Nuevos Plazos Oficiales en el SUT</strong>
                      <p>
                        Período 2025: <strong><time dateTime="2027-01-31">31 de enero de 2027</time></strong>
                        <br />
                        Período 2026: <strong><time dateTime="2027-02-28">28 de febrero de 2027</time></strong>
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="hero-card-checkpoints">
                  <li>✔ Alineado al Acuerdo MDT-2025-006 (Reforma MTDH-2026-049)</li>
                  <li>✔ 5 módulos completos cubriendo literales a), b), c), d) y e)</li>
                  <li>✔ Carga flexible de 10 a 40 horas + matriz Art. 3.1</li>
                  <li>✔ Cobertura: nómina, representante legal y directorio</li>
                  <li>✔ Expediente listo para SUT y verificación de oficio (Art. 9)</li>
                </ul>

                <button
                  type="button"
                  className="btn-card-full-cta"
                  onClick={onOpenContact}
                >
                  Cotizar para mi Equipo de Colaboradores &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. SECCIÓN: QUÉ CAMBIA CON LA REFORMA MTDH-2026-049 (CUADRO COMPARATIVO + CLAVES) */}
      <section className="section-padding bg-alt-light" aria-labelledby="marco-legal-heading">
        <div className="container">
          <div className="section-title text-center">
            <span className="subtitle">ANÁLISIS NORMATIVO COMPLETO &bull; ECUADOR</span>
            <h2 id="marco-legal-heading">¿Qué cambia con la Reforma MTDH-2026-049 al Acuerdo MDT-2025-006?</h2>
            <p className="section-desc" style={{ maxWidth: '860px', textAlign: 'left', margin: '0 0 1.5rem 0' }}>
              Expedido el <strong>30 de noviembre de 2026</strong> por el Ministerio de Trabajo y Desarrollo Humano y vigente desde su suscripción, el{' '}
              <strong>Acuerdo Ministerial MTDH-2026-049</strong> no elimina la obligación anual de capacitar: la reorganiza con nuevas reglas de carga horaria, contenidos, convalidación, sanciones y verificación de oficio, derogando además el anterior Acuerdo MDT-2025-185.
            </p>
          </div>

          {/* Tabla comparativa Antes vs Después */}
          <div className="igualdad-comparison-wrap" role="region" aria-labelledby="tabla-comparativa-caption" tabIndex={0}>
            <table className="igualdad-comparison-table">
              <caption id="tabla-comparativa-caption" className="sr-only">
                Comparación entre el texto anterior del Acuerdo MDT-2025-006 y la reforma vigente MTDH-2026-049
              </caption>
              <thead>
                <tr>
                  <th scope="col">Aspecto Normativo</th>
                  <th scope="col">Texto anterior (MDT-2025-006)</th>
                  <th scope="col">Después de la reforma (MTDH-2026-049)</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => (
                  <tr key={idx}>
                    <th scope="row">{row.aspect}</th>
                    <td>{row.before}</td>
                    <td><strong>{row.after}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tarjetas clave: Sector Privado/Público, Art. 3.1, Art. 6 y Art. 9 */}
          <div className="normative-cards-grid" style={{ marginTop: '2.5rem' }}>
            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">🏢</div>
              <h3>Sector Privado y Sector Público (Art. 3)</h3>
              <p>
                <strong>Sector privado:</strong> todas las empresas deben capacitar a todos sus trabajadores, <strong>incluyendo al representante legal y miembros del directorio</strong> (10 a 40h según planificación interna). <strong>Sector público:</strong> máxima autoridad o delegado capacita a todos los obreros y servidores, incluida la propia autoridad, según el Plan Anual aprobado.
              </p>
              <div className="normative-tag">Cobertura 100% Obligatoria</div>
            </article>

            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">🔄</div>
              <h3>Cómputo de Horas Concurrentes (Art. 3.1)</h3>
              <p>
                Se computan horas dictadas por <strong>Planes de Igualdad</strong> y el <strong>Protocolo de Prevención de Discriminación, Violencia y Acoso Laboral</strong>, siempre que aborden los literales <strong>a), b), c) y d)</strong>. No exige repetir contenidos acreditados para el mismo período y personas, pero requiere una <strong>matriz documentada</strong> con evidencias.
              </p>
              <div className="normative-tag">Sin Duplicar Costos</div>
            </article>

            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">⚖️</div>
              <h3>Infracción Grave y Sanciones (Art. 6)</h3>
              <p>
                En el sector privado (Código del Trabajo), omitir la capacitación es una <strong>infracción laboral grave</strong> (Art. 42, numeral 36), verificable mediante inspección y sancionada conforme al <strong>Acuerdo MDT-2023-140</strong> o norma vigente. En el sector público (LOSEP) activa el proceso disciplinario contra el funcionario responsable.
              </p>
              <div className="normative-tag">Blindaje Jurídico</div>
            </article>

            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">🔍</div>
              <h3>Verificación de Oficio y Certificación (Art. 9)</h3>
              <p>
                Además de la postulación voluntaria, el Ministerio podrá <strong>verificar de oficio</strong> el cumplimiento de los artículos 3 y 4 (Art. 10 de la Ley). Una vez verificado, el <strong>Director Regional de Trabajo y Servicio Público</strong> emite la certificación oficial, por lo que conviene mantener el expediente al día todo el año.
              </p>
              <div className="normative-tag">Control Permanente</div>
            </article>
          </div>

          {/* Plazos oficiales de reporte en el SUT (MTDH-2026-049) */}
          <div className="igualdad-deadlines-strip">
            <div className="deadline-strip-item">
              <span className="deadline-strip-badge">Reporte SUT Período 2025 • MTDH-2026-049</span>
              <strong>Hasta el <time dateTime="2027-01-31">31 de enero de 2027</time></strong>
              <p>
                Plazo ampliado (derogando el anterior límite del 30 de noviembre del MDT-2025-185) para cargar en el SUT las evidencias, asistencia y certificados del año 2025.
              </p>
            </div>
            <div className="deadline-strip-item">
              <span className="deadline-strip-badge">Reporte SUT Período 2026 • MTDH-2026-049</span>
              <strong>Hasta el <time dateTime="2027-02-28">28 de febrero de 2027</time></strong>
              <p>
                Plazo ampliado para registrar en el SUT el cumplimiento del período 2026 (10 a 40 horas, 5 literales), verificando la inclusión de representante legal y directorio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN: TEMARIO COMPLETO (5 MÓDULOS ALINEADOS A LITERALES a–e DEL NUEVO ART. 3) */}
      <section className="section-padding" aria-labelledby="temario-heading">
        <div className="container">
          <div className="section-title text-center">
            <span className="subtitle">NUEVO ARTÍCULO 3 &bull; 5 EJES OBLIGATORIOS (10 A 40 HORAS)</span>
            <h2 id="temario-heading">Estructura Académica del Programa: Literales a), b), c), d) y e)</h2>
            <p className="section-desc" style={{ maxWidth: '860px', textAlign: 'left', margin: '0 0 1.5rem 0' }}>
              Actualizamos nuestro temario a los <strong>cinco literales obligatorios</strong> del nuevo Artículo 3, incorporando el <strong>nuevo literal d)</strong> (igualdad de oportunidades, inclusión laboral y conciliación laboral-familiar) y reubicando el trabajo de igual valor en el <strong>literal e)</strong>. Disponible en formato integral (40 horas) o modular/complementario (10 a 20 horas) si tu empresa convalida horas previas bajo el Art. 3.1.
            </p>
          </div>

          <div className="modules-grid-list igualdad-modules-grid">
            {modules.map((m, index) => (
              <article key={index} className={`module-item-card${m.isNew ? ' module-card-new' : ''}`}>
                <div className="module-card-header-row">
                  <div className="module-item-badge">{m.number}</div>
                  <span className={`module-status-pill${m.isNew ? ' is-new' : ''}`}>{m.tag}</span>
                </div>
                <h3 className="module-item-title">{m.title}</h3>
                <div className="module-objective-box">
                  <strong><span aria-hidden="true">🎯</span> Objetivo Pedagógico:</strong>
                  <span>{m.objective}</span>
                </div>
                <p className="module-item-desc" style={{ margin: 0 }}>{m.desc}</p>
              </article>
            ))}
          </div>

          {/* Checklist de acción inmediata para el empleador */}
          <div className="igualdad-action-checklist">
            <h3><span aria-hidden="true">✅</span> ¿Qué debe hacer ahora tu empresa?</h3>
            <ul>
              {employerChecklist.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Banner de llamada dentro de la sección */}
          <div className="temario-callout-box">
            <div className="callout-content">
              <h3>¿Ya dictaste capacitaciones de acoso o Planes de Igualdad este año?</h3>
              <p>
                Elaboramos tu matriz de cálculo de horas concurrentes (Art. 3.1), incorporamos el nuevo literal d) y diseñamos el plan exacto (10, 20 o 40 horas) adaptado a los turnos de tu organización.
              </p>
            </div>
            <button type="button" className="nav-cta-btn" onClick={onOpenContact}>
              Solicitar Diagnóstico &amp; Plan &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 4. METODOLOGÍA & TIMELINE DE APRENDIZAJE (ERCA + BLENDED) */}
      <section className="section-padding bg-alt-light" aria-labelledby="metodologia-heading">
        <div className="container">
          <div className="section-title text-center">
            <span className="subtitle">METODOLOGÍA PEDAGÓGICA ERCA &bull; BLENDED LEARNING</span>
            <h2 id="metodologia-heading">Plan de Implementación y Acompañamiento hasta el SUT</h2>
            <p className="section-desc" style={{ maxWidth: '840px', textAlign: 'left', margin: '0 0 1.5rem 0' }}>
              Implementamos el modelo de Aula Invertida optimizado mediante la metodología pedagógica ERCA (Experiencia, Reflexión, Conceptualización y Aplicación), asegurando cumplimiento normativo sin fricciones en la jornada laboral.
            </p>
          </div>

          <ol className="igualdad-timeline-grid">
            {timelineSteps.map((t, index) => (
              <li key={index} className="igualdad-timeline-card">
                <span className="igualdad-timeline-step" aria-hidden="true">{t.step}</span>
                <span className="igualdad-timeline-tag">{t.tag}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. MODALIDADES DE IMPLEMENTACIÓN B2B */}
      <section className="section-padding" aria-labelledby="modalidades-heading">
        <div className="container">
          <div className="section-title text-center">
            <span className="subtitle">MODALIDADES FLEXIBLES MTDH-2026-049</span>
            <h2 id="modalidades-heading">Opciones de Capacitación Adaptadas a tu Operación</h2>
            <p className="section-desc" style={{ maxWidth: '800px', textAlign: 'left', margin: '0 0 1.5rem 0' }}>
              Evita fricciones en la jornada laboral. Implementamos la modalidad presencial, virtual o híbrida (sincrónica o asincrónica) que mejor se adapte al volumen, turnos y dinamismo de tu nómina.
            </p>
          </div>

          <div className="modalities-grid">
            <article className="modality-card">
              <div className="modality-icon" aria-hidden="true">💻</div>
              <h3>Virtual Asincrónica (Plataforma 24/7)</h3>
              <p>
                Cada colaborador, directivo y representante legal ingresa con usuario personal y completa de 10 a 40 horas a su ritmo, con recursos interactivos, lecturas y evaluaciones automáticas.
              </p>
              <ul className="modality-perks">
                <li>✔ Cero interrupciones en turnos o atención al cliente</li>
                <li>✔ Panel de seguimiento y trazabilidad para RRHH</li>
                <li>✔ Acceso desde PC, tablet o smartphone</li>
              </ul>
            </article>

            <article className="modality-card">
              <div className="modality-icon" aria-hidden="true">🎙️</div>
              <h3>Virtual Sincrónica o Híbrida (En Vivo)</h3>
              <p>
                Sesiones interactivas en tiempo real por Zoom/Teams dictadas por consultores senior de BaluarTalent, combinables con trabajo autónomo para optimizar el tiempo de equipos y directorios.
              </p>
              <ul className="modality-perks">
                <li>✔ Interacción directa con abogados laborales</li>
                <li>✔ Grabación y registro digital de asistencia</li>
                <li>✔ Talleres prácticos aplicados a la empresa</li>
              </ul>
            </article>

            <article className="modality-card">
              <div className="modality-icon" aria-hidden="true">🏢</div>
              <h3>In-Company Presencial</h3>
              <p>
                Talleres ejecutivos in situ en las instalaciones de tu organización para directorios, representantes legales, gerentes de nómina y comités de igualdad y clima organizacional.
              </p>
              <ul className="modality-perks">
                <li>✔ Dinámicas de trabajo grupal y casos reales</li>
                <li>✔ Diagnóstico preliminar in situ de bandas salariales</li>
                <li>✔ Material didáctico y diplomas oficiales</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 6. ENTREGABLES Y BENEFICIOS PARA LA EMPRESA */}
      <section className="section-padding bg-alt-light" aria-labelledby="entregables-heading">
        <div className="container">
          <div className="deliverables-wrapper">
            <div className="deliverables-content">
              <span className="subtitle">EXPEDIENTE AUDITABLE PARA EL SUT Y VERIFICACIÓN DE OFICIO</span>
              <h2 id="entregables-heading">Alcance del Servicio y Entregables Corporativos</h2>
              <p style={{ textAlign: 'left', marginBottom: '1.8rem' }}>
                Garantizamos que tu carpeta de Talento Humano cuente con toda la documentación probatoria requerida para cargar en el SUT y responder ante verificaciones de oficio (Art. 9):
              </p>

              <div className="deliverables-list">
                <div style={{ marginBottom: '1.2rem' }}>
                  <h3 className="deliverables-group-title deliverables-group-primary">
                    <span aria-hidden="true">🏢</span> Para la Organización (Empresa):
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    <div className="deliverable-row">
                      <div className="deliv-icon" aria-hidden="true">📋</div>
                      <div>
                        <strong>Informe Técnico de Gestión y Matriz Art. 3.1</strong>
                        <p>Documento ejecutivo institucional con nómina cubierta (incluyendo representante legal y directorio), mapeo de literales a–e, convalidación de horas concurrentes y firmas de facilitadores.</p>
                      </div>
                    </div>
                    <div className="deliverable-row">
                      <div className="deliv-icon" aria-hidden="true">📊</div>
                      <div>
                        <strong>Registro Consolidado de Asistencia y Trazabilidad</strong>
                        <p>Reporte técnico detallado con registros automatizados de conexión y permanencia en plataforma LMS que certifica las horas completadas para el SUT.</p>
                      </div>
                    </div>
                    <div className="deliverable-row">
                      <div className="deliv-icon" aria-hidden="true">📐</div>
                      <div>
                        <strong>Matriz de Calificaciones y Respaldo de Evaluaciones</strong>
                        <p>Base de datos auditable con notas (&ge; 70/100) y evidencias de aprobación por participante, incorporaciones y recuperaciones durante el año.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="deliverables-group-title deliverables-group-secondary">
                    <span aria-hidden="true">🎓</span> Para los Colaboradores (Participantes):
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    <div className="deliverable-row">
                      <div className="deliv-icon" aria-hidden="true">📜</div>
                      <div>
                        <strong>Certificados Individuales con Validación Digital</strong>
                        <p>Con código único verificable en línea para el 100% de participantes aprobados, acreditando las horas académicas bajo el Acuerdo MDT-2025-006 (Reforma MTDH-2026-049).</p>
                      </div>
                    </div>
                    <div className="deliverable-row">
                      <div className="deliv-icon" aria-hidden="true">📖</div>
                      <div>
                        <strong>Manual Digital del Participante</strong>
                        <p>Compendio descargable en PDF con los 5 ejes actualizados del Art. 3, metodologías de trabajo de igual valor y guías prácticas sobre canales de denuncia.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="deliverables-card-highlight">
              <div className="highlight-seal">
                <span className="seal-star" aria-hidden="true">⭐</span>
                <h3>Garantía de Cumplimiento Normativo</h3>
                <p>
                  Capacitación alineada punto a punto con la Ley Orgánica para la Igualdad Salarial, el Acuerdo MDT-2025-006 y la reforma MTDH-2026-049 de Ecuador.
                </p>
                <div className="seal-stats">
                  <div className="stat-pill">
                    <strong>10–40h</strong>
                    <span>Carga Anual</span>
                  </div>
                  <div className="stat-pill">
                    <strong>5 Ejes</strong>
                    <span>Lit. a–e</span>
                  </div>
                  <div className="stat-pill">
                    <strong>31 Ene</strong>
                    <span>SUT 2025</span>
                  </div>
                  <div className="stat-pill">
                    <strong>28 Feb</strong>
                    <span>SUT 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PREGUNTAS FRECUENTES (ACORDEÓN NATIVO <details> — MODERN WEB GUIDANCE) */}
      <section className="section-padding" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-title text-center">
            <span className="subtitle">RESOLUCIÓN DE DUDAS FRECUENTES</span>
            <h2 id="faq-heading">Preguntas Frecuentes sobre el Acuerdo MDT-2025-006 (Reforma MTDH-2026-049)</h2>
            <p className="section-desc">
              Todo lo que Talento Humano y Gerencia Legal deben saber sobre la carga de 10 a 40 horas, el nuevo literal d), la convalidación (Art. 3.1), sanciones (Art. 6), verificación de oficio (Art. 9) y plazos del SUT.
            </p>
          </div>

          <div className="faq-accordion-list faq-native-accordion">
            {faqs.map((faq, index) => (
              <details key={index} className="faq-accordion-item">
                <summary className="faq-summary">{faq.q}</summary>
                <div className="faq-answer-pane">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER FINAL B2B */}
      <section className="section-padding igualdad-final-cta-section" aria-labelledby="cta-final-heading">
        <div className="container">
          <div className="igualdad-cta-box">
            <div className="cta-box-badge">
              <span aria-hidden="true">📢</span> PLAZOS AMPLIADOS SUT &bull; 31 ENE 2027 (2025) Y 28 FEB 2027 (2026)
            </div>
            <h2 id="cta-final-heading">Asegura el reporte en el SUT a tiempo</h2>
            <p>
              No expongas a tu organización a inspecciones de oficio ni infracciones graves. Verifica la inclusión del representante legal y directorio, convalida tus capacitaciones previas (Art. 3.1) y completa los 5 ejes obligatorios con respaldo oficial.
            </p>

            <div className="cta-box-buttons">
              <a
                href={`https://wa.me/593964196795?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-glow btn-lg"
              >
                Contactar por WhatsApp <span aria-hidden="true">💬</span>
              </a>
              <a
                href="mailto:info@baluartalent.com?subject=Cotizaci%C3%B3n%20Capacitaci%C3%B3n%20Igualdad%20Salarial%20MDT-2025-006%20Reforma%20MTDH-2026-049"
                className="btn-secondary-glow btn-lg btn-email-cta"
              >
                <span aria-hidden="true">✉️</span> info@baluartalent.com
              </a>
            </div>

            <div className="cta-box-foot">
              <div className="cta-foot-contact-row">
                <span>Canales Oficiales:</span>
                <a href="mailto:info@baluartalent.com" className="foot-contact-link"><span aria-hidden="true">✉️</span> info@baluartalent.com</a>
                <span className="foot-separator" aria-hidden="true">&bull;</span>
                <a href="tel:+593964196795" className="foot-contact-link"><span aria-hidden="true">📞</span> Telf/Cel: 0964196795</a>
                <span className="foot-separator" aria-hidden="true">&bull;</span>
                <span>Cobertura en todo el Ecuador</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
