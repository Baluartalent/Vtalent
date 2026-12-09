export default function IgualdadSalarial({ onOpenContact }) {
  const whatsappMessage = encodeURIComponent(
    'Hola BaluarTalent & Co., deseo solicitar asesoría y una cotización corporativa para la Capacitación Obligatoria de Igualdad Salarial (Acuerdo Ministerial MDT-2025-006 - Reforma MTDH-2026-049) y el reporte en el SUT para nuestra empresa.'
  );

  const faqs = [
    {
      q: '¿Qué es el Acuerdo Ministerial Nro. MTDH-2026-049?',
      a: 'Es la reforma expedida el 30 de noviembre de 2026 por el Ministerio de Trabajo y Desarrollo Humano que actualiza el Reglamento de la Ley Orgánica para la Igualdad Salarial entre Mujeres y Hombres (reformando el MDT-2025-006 y derogando el MDT-2025-185). Define una carga anual de 10 a 40 horas, permite convalidar horas de otras capacitaciones laborales de género y amplía los plazos de reporte en el SUT.'
    },
    {
      q: '¿Quiénes están obligados a recibir esta capacitación?',
      a: 'Todos los empleadores del sector privado, instituciones del Estado y empresas públicas en Ecuador. En el sector privado, la formación es obligatoria sin excepción para toda la nómina, incluyendo expresamente al representante legal y a los miembros del directorio. En el sector público aplica a todos los obreros y servidores, incluida la máxima autoridad o su delegado.'
    },
    {
      q: '¿Cómo cumplir sin duplicar costos ni tiempo del personal (convalidación de horas)?',
      a: 'Las horas de capacitación y sensibilización ya dictadas durante el año en Planes de Igualdad o en el Protocolo de Prevención de la Discriminación, Violencia y Acoso Laboral sí suman para cumplir este requisito, siempre que cubran los ejes temáticos de ley y cuenten con respaldo. Puedes convalidar esas horas y completar con nosotros únicamente lo faltante dentro del rango de 10 a 40 horas anuales.'
    },
    {
      q: '¿Cuáles son los nuevos plazos de reporte en el SUT y para Planes de Igualdad?',
      a: 'El Acuerdo MTDH-2026-049 amplió el reporte de capacitaciones de Igualdad Salarial en el SUT hasta el 31 de enero de 2027 (para el cumplimiento del año 2025) y hasta el 28 de febrero de 2027 (para el cumplimiento del año 2026). Adicionalmente, mediante el Acuerdo MDT-2025-184, las empresas privadas con 50 o más trabajadores tienen hasta el 31 de diciembre de 2026 para registrar sus Planes de Igualdad en el SUT.'
    },
    {
      q: '¿Cuál es la sanción por incumplir con la capacitación o el reporte?',
      a: 'El Ministerio podrá verificar el cumplimiento de oficio. En el sector privado (Código del Trabajo, art. 42 numeral 36), la omisión constituye una infracción laboral grave sancionable con multas tras inspección de trabajo conforme al Acuerdo Ministerial MDT-2023-140 o norma sancionatoria vigente. En entidades públicas (LOSEP), se inicia un proceso disciplinario contra el funcionario responsable.'
    },
    {
      q: '¿Qué entregables y certificados recibe la empresa para cargar en el SUT?',
      a: 'Entregamos: 1) Certificados individuales con código único verificable en línea y respaldo normativo (MTDH-2026-049 / MDT-2025-006) para cada participante aprobado (nota mínima 70/100) y 2) Informe técnico consolidado de gestión, asistencia y trazabilidad LMS incluyendo nómina, representante legal y directorio.'
    }
  ];

  const modules = [
    {
      number: 'Módulo 1',
      title: 'Marco Legal, Derechos Laborales y Reforma MTDH-2026-049',
      objective: 'Comprender la Ley Orgánica para la Igualdad Salarial, el Acuerdo MDT-2025-006 y las nuevas reglas del Acuerdo MTDH-2026-049.',
      desc: 'Derechos y obligaciones laborales de mujeres y hombres, Convenios OIT 100 y 111, carga horaria reglamentaria (10 a 40 horas), convalidación de horas previas, obligaciones del representante legal y directorio, y carga de evidencias en el SUT.'
    },
    {
      number: 'Módulo 2',
      title: 'Igualdad de Género, Inclusión y Conciliación Laboral-Familiar',
      objective: 'Reconocer sesgos inconscientes y aplicar prácticas de inclusión y conciliación de la vida laboral y familiar.',
      desc: 'Medición de la brecha salarial en Ecuador, segregación horizontal y vertical (techo de cristal), sesgos en selección, evaluación y complementos salariales, corresponsabilidad y políticas de conciliación laboral y familiar.'
    },
    {
      number: 'Módulo 3',
      title: 'Erradicación de la Violencia y No Discriminación Laboral',
      objective: 'Identificar conductas de acoso y discriminación aplicando los protocolos obligatorios vigentes del Ministerio.',
      desc: 'Tipificación de violencia laboral y acoso por razones de género (Convenio 190 OIT), articulación con el Protocolo de Prevención de Discriminación, Violencia y Acoso Laboral (horas convalidables), rutas seguras de denuncia y medidas sin represalias.'
    },
    {
      number: 'Módulo 4',
      title: 'Trabajo de Igual Valor y Auditoría Técnica Salarial',
      objective: 'Aplicar criterios técnicos objetivos para valorar puestos según sus funciones y garantizar equidad retributiva.',
      desc: 'El principio de trabajo de igual valor según funciones del personal, factores objetivos de valoración (competencias, esfuerzo, responsabilidad y condiciones), bandas salariales neutrales, diagnóstico de brecha y evaluación final (mín. 70/100).'
    }
  ];

  const timelineSteps = [
    {
      step: '01',
      title: 'Auditoría de Horas & Diagnóstico (DNC)',
      desc: 'Revisamos capacitaciones previas de 2025 y 2026 (Planes de Igualdad y Prevención de Acoso) para convalidar horas y censamos al 100% del personal, representante legal y directorio.',
      tag: 'Convalidación'
    },
    {
      step: '02',
      title: 'Diseño Curricular Flexible (10 a 40 Horas)',
      desc: 'Estructuramos el programa integral de 40 horas o la ruta complementaria desde 10 horas en modalidad virtual, presencial o híbrida sin afectar tus turnos.',
      tag: 'Planificación'
    },
    {
      step: '03',
      title: 'Ejecución Metodología ERCA 24/7',
      desc: 'Formación interactiva con trazabilidad automática en plataforma LMS, casos prácticos sectoriales y acompañamiento de consultores legales senior.',
      tag: 'Formación Activa'
    },
    {
      step: '04',
      title: 'Certificación Oficial & Reporte en el SUT',
      desc: 'Evaluación final (≥ 70/100), emisión de certificados digitales verificables y carpeta técnica lista para cargar en el SUT antes del 31 de enero y 28 de febrero de 2027.',
      tag: 'Blindaje Legal'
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
                Cumple con las nuevas reglas del Ministerio de Trabajo y Desarrollo Humano sin duplicar capacitaciones:
                carga anual flexible de <strong>10 a 40 horas</strong>, convalidación de horas previas y nuevos plazos para reportar en el SUT hasta el{' '}
                <strong><time dateTime="2027-01-31">31 de enero de 2027</time></strong> (período 2025) y{' '}
                <strong><time dateTime="2027-02-28">28 de febrero de 2027</time></strong> (período 2026).
              </p>

              {/* Badges de especificaciones clave */}
              <div className="igualdad-specs-grid">
                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">⏳</span>
                  <div>
                    <strong>Duración: 10 a 40 horas</strong>
                    <span>Presencial, virtual o híbrida</span>
                  </div>
                </div>

                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">👥</span>
                  <div>
                    <strong>100% del personal y directivos</strong>
                    <span>Incluye representante legal y directorio</span>
                  </div>
                </div>

                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">🔄</span>
                  <div>
                    <strong>Convalidación de horas</strong>
                    <span>Suman Planes de Igualdad y Acoso</span>
                  </div>
                </div>

                <div className="igualdad-spec-item">
                  <span className="spec-icon" aria-hidden="true">📜</span>
                  <div>
                    <strong>Certificado y respaldo SUT</strong>
                    <span>Validación digital ante inspecciones</span>
                  </div>
                </div>
              </div>

              {/* Acciones principales B2B */}
              <div className="igualdad-hero-cta-group">
                <a
                  href="mailto:info@baluartalent.com?subject=Solicitud%20de%20Asesor%C3%ADa%20y%20Cotizaci%C3%B3n%20B2B%20-%20Igualdad%20Salarial%20MTDH-2026-049"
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
                  alt="Capacitación Obligatoria Ley de Igualdad Salarial Ecuador MTDH-2026-049"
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
                  <li>✔ Carga flexible de 10 a 40 horas con convalidación</li>
                  <li>✔ Cobertura: nómina, representante legal y directorio</li>
                  <li>✔ Informe consolidado de asistencia para carga en SUT</li>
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

      {/* 2. SECCIÓN: NUEVAS REGLAS Y PRÓRROGAS (MARCO LEGAL ACTUALIZADO) */}
      <section className="section-padding bg-alt-light" aria-labelledby="marco-legal-heading">
        <div className="container">
          <div className="section-title text-center">
            <span className="subtitle">MARCO LEGAL ACTUALIZADO &bull; ECUADOR</span>
            <h2 id="marco-legal-heading">Nuevas Reglas y Prórrogas del Acuerdo MTDH-2026-049</h2>
            <p className="section-desc" style={{ maxWidth: '840px', textAlign: 'left', margin: '0 0 1.5rem 0' }}>
              El 30 de noviembre de 2026, el Ministerio de Trabajo y Desarrollo Humano expidió el{' '}
              <strong>Acuerdo Ministerial Nro. MTDH-2026-049</strong> (que reforma el MDT-2025-006 y deroga el MDT-2025-185),
              actualizando la carga horaria, habilitando la convalidación de capacitaciones previas y ampliando los plazos para reportar evidencias en el{' '}
              <strong>Sistema Único de Trabajo (SUT)</strong>.
            </p>
          </div>

          <div className="normative-cards-grid">
            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">⚖️</div>
              <h3>Carga Horaria Flexible (10 a 40 Horas)</h3>
              <p>
                Las organizaciones deben ejecutar procesos de capacitación continua con una duración mínima de <strong>10 horas</strong> y máxima de <strong>40 horas anuales</strong>, en modalidad presencial, virtual o híbrida (sincrónica o asincrónica).
              </p>
              <div className="normative-tag">MTDH-2026-049 Vigente</div>
            </article>

            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">🔄</div>
              <h3>Convalidación de Horas Previas</h3>
              <p>
                Las horas ya dictadas por <strong>Planes de Igualdad</strong> o el <strong>Protocolo de Prevención de Discriminación, Violencia y Acoso Laboral</strong> sí suman para cumplir este requisito si cubren los ejes temáticos y tienen respaldo.
              </p>
              <div className="normative-tag">Sin Duplicar Costos</div>
            </article>

            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">👥</div>
              <h3>Nómina, Representante Legal y Directorio</h3>
              <p>
                En el sector privado aplica a todas las empresas y exige capacitar a todo el personal, <strong>incluyendo expresamente al representante legal y a los miembros del directorio</strong>. En el sector público incluye a obreros, servidores y máxima autoridad o delegado.
              </p>
              <div className="normative-tag">Cobertura 100% Obligatoria</div>
            </article>

            <article className="normative-card">
              <div className="normative-card-icon" aria-hidden="true">🛡️</div>
              <h3>Inspecciones de Oficio y Sanciones</h3>
              <p>
                El Ministerio verificará el cumplimiento de oficio. En el sector privado constituye una <strong>infracción laboral grave</strong> (Art. 42 num. 36 del Código del Trabajo, multas conforme al MDT-2023-140); en el sector público activa el régimen disciplinario bajo la LOSEP.
              </p>
              <div className="normative-tag">Blindaje Jurídico</div>
            </article>
          </div>

          {/* Plazos oficiales de reporte en el SUT (MTDH-2026-049) */}
          <div className="igualdad-deadlines-strip">
            <div className="deadline-strip-item">
              <span className="deadline-strip-badge">Reporte SUT Período 2025 • MTDH-2026-049</span>
              <strong>Hasta el <time dateTime="2027-01-31">31 de enero de 2027</time></strong>
              <p>
                Plazo ampliado para cargar en el SUT las evidencias, registros de asistencia y certificados de la capacitación correspondiente al año 2025.
              </p>
            </div>
            <div className="deadline-strip-item">
              <span className="deadline-strip-badge">Reporte SUT Período 2026 • MTDH-2026-049</span>
              <strong>Hasta el <time dateTime="2027-02-28">28 de febrero de 2027</time></strong>
              <p>
                Plazo ampliado para registrar en el SUT el cumplimiento del período 2026 (10 a 40 horas), verificando la inclusión de representante legal y directorio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN: TEMARIO COMPLETO (EJES MÍNIMOS OBLIGATORIOS MTDH-2026-049) */}
      <section className="section-padding" aria-labelledby="temario-heading">
        <div className="container">
          <div className="section-title text-center">
            <span className="subtitle">CONTENIDOS MÍNIMOS OBLIGATORIOS &bull; 10 A 40 HORAS</span>
            <h2 id="temario-heading">Estructura Académica del Programa (Integral o Convalidable)</h2>
            <p className="section-desc" style={{ maxWidth: '840px', textAlign: 'left', margin: '0 0 1.5rem 0' }}>
              Un programa diseñado por especialistas en derecho laboral, remuneraciones y desarrollo organizacional que cubre todos los ejes exigidos por el Acuerdo MTDH-2026-049, adaptable tanto en formato completo (40 horas) como en módulos complementarios (desde 10 horas) si tu empresa convalida horas previas.
            </p>
          </div>

          <div className="modules-grid-list igualdad-modules-grid">
            {modules.map((m, index) => (
              <article key={index} className="module-item-card">
                <div style={{ marginBottom: '1rem' }}>
                  <div className="module-item-badge">{m.number}</div>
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

          {/* Banner de llamada dentro de la sección */}
          <div className="temario-callout-box">
            <div className="callout-content">
              <h3>¿Ya dictaste capacitaciones de acoso o Planes de Igualdad este año?</h3>
              <p>
                Auditamos tus respaldos de 2025 y 2026, convalidamos las horas elegibles y diseñamos un plan a la medida (10 a 40 horas) adaptado a los turnos y niveles de tu organización.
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
              Evita fricciones en la jornada laboral. Implementamos la modalidad presencial, virtual o híbrida que mejor se adapte al volumen, turnos y dinamismo de tu nómina.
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
              <span className="subtitle">EVIDENCIAS AUDITABLES PARA EL SUT</span>
              <h2 id="entregables-heading">Alcance del Servicio y Entregables Corporativos</h2>
              <p style={{ textAlign: 'left', marginBottom: '1.8rem' }}>
                Garantizamos que tu carpeta de Talento Humano cuente con toda la documentación probatoria requerida para cargar en el SUT y responder ante inspecciones de oficio:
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
                        <strong>Informe Técnico de Gestión y Convalidación</strong>
                        <p>Documento ejecutivo institucional con nómina cubierta (incluyendo representante legal y directorio), calificaciones, horas acreditadas y firmas de facilitadores.</p>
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
                        <strong>Matriz de Calificaciones y Herramientas Técnicas</strong>
                        <p>Base de datos auditable con notas (&ge; 70/100) y copias de las plantillas de diagnóstico y auditoría salarial básica desarrolladas durante el programa.</p>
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
                        <p>Compendio descargable en PDF con fundamentos legales actualizados, metodologías de trabajo de igual valor y guías sobre canales de denuncia.</p>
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
                    <strong>100%</strong>
                    <span>Incl. Directivos</span>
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
              Todo lo que Talento Humano y Gerencia Legal deben saber sobre la prórroga, convalidación de horas y carga de respaldos en el SUT.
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
              No expongas a tu organización a inspecciones de oficio ni infracciones graves. Verifica la inclusión del representante legal y directorio, convalida tus capacitaciones previas y completa las horas requeridas con respaldo oficial.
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
                href="mailto:info@baluartalent.com?subject=Cotizaci%C3%B3n%20Capacitaci%C3%B3n%20Igualdad%20Salarial%20MTDH-2026-049"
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
