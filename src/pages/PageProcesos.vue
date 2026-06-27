<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import OPestanas from '../components/OPestanas.vue'
import OCifras from '../components/OCifras.vue'
import OColapsables from '../components/OColapsables.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Procesos' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1029/1440/300" alt="Procesos y estándares" />

  <OCifras
    titulo="Calidad en números"
    bajada="Indicadores clave que reflejan el nivel de madurez y consistencia de nuestros procesos operacionales."
    :items="[
      { numero: 99, etiqueta: '% de cumplimiento SLA' },
      { numero: 47, etiqueta: 'procesos documentados' },
      { numero: 3, etiqueta: 'certificaciones activas' },
      { numero: 12, etiqueta: 'auditorías anuales' },
    ]"
  />

  <OPestanas
    :tabs="[
      {
        titulo: 'Estándares',
        contenido: `
          <h2>Marco de estándares</h2>
          <p>Todos nuestros proyectos siguen un conjunto de estándares técnicos y de gestión que garantizan coherencia, trazabilidad y calidad a lo largo del ciclo de vida completo.</p>
          <h3>Estándares técnicos</h3>
          <ul>
            <li>Código revisado por pares antes de cada merge a rama principal.</li>
            <li>Cobertura mínima de pruebas del 80% en módulos críticos.</li>
            <li>Linting automático y formateo consistente en todos los repositorios.</li>
            <li>Versionado semántico (SemVer) aplicado a todas las releases.</li>
          </ul>
          <h3>Estándares de gestión</h3>
          <ul>
            <li>Documentación de decisiones técnicas mediante Architecture Decision Records (ADR).</li>
            <li>Retrospectivas quincenales con registro de acciones y seguimiento.</li>
            <li>Definición clara de <em>Definition of Done</em> en todos los equipos.</li>
          </ul>
          <blockquote>Un estándar que no se mide no existe. Por eso cada indicador tiene un responsable y una frecuencia de revisión asignados.</blockquote>
        `
      },
      {
        titulo: 'Auditorías',
        contenido: `
          <h2>Ciclo de auditorías</h2>
          <p>Realizamos auditorías internas y externas de forma regular para verificar el cumplimiento de nuestros propios estándares y de los requisitos de nuestros clientes.</p>
          <h3>Auditorías internas</h3>
          <p>Cada trimestre un equipo independiente revisa los proyectos activos evaluando calidad de código, documentación, seguridad y cumplimiento de acuerdos de nivel de servicio.</p>
          <table>
            <thead><tr><th>Tipo</th><th>Frecuencia</th><th>Responsable</th></tr></thead>
            <tbody>
              <tr><td>Seguridad</td><td>Mensual</td><td>Equipo de seguridad</td></tr>
              <tr><td>Calidad de código</td><td>Trimestral</td><td>Tech Lead</td></tr>
              <tr><td>Cumplimiento SLA</td><td>Mensual</td><td>Director de operaciones</td></tr>
              <tr><td>Satisfacción cliente</td><td>Semestral</td><td>Account Manager</td></tr>
            </tbody>
          </table>
          <h3>Auditorías externas</h3>
          <p>Anualmente contratamos auditores externos para validar nuestras prácticas de seguridad, privacidad de datos y gestión de proyectos frente a estándares internacionales.</p>
        `
      },
      {
        titulo: 'Mejora continua',
        contenido: `
          <h2>Sistema de mejora continua</h2>
          <p>La mejora continua no es un proyecto con fecha de término, sino un proceso permanente integrado en la operación diaria de todos los equipos.</p>
          <h3>Ciclo de mejora</h3>
          <ol>
            <li><strong>Medir</strong> — recopilamos métricas de proceso, producto y satisfacción de forma sistemática.</li>
            <li><strong>Analizar</strong> — identificamos patrones, cuellos de botella y oportunidades de mejora.</li>
            <li><strong>Proponer</strong> — los equipos generan propuestas concretas con impacto estimado.</li>
            <li><strong>Implementar</strong> — las mejoras aprobadas se ejecutan con responsable y plazo definidos.</li>
            <li><strong>Verificar</strong> — medimos el impacto real de cada mejora implementada.</li>
          </ol>
          <h3>Herramientas que usamos</h3>
          <ul>
            <li>Tableros Kanban para visualizar el flujo de trabajo y detectar bloqueos.</li>
            <li>Net Promoter Score (NPS) trimestral con clientes activos.</li>
            <li>Registro de incidentes con análisis de causa raíz (RCA).</li>
          </ul>
        `
      },
      {
        titulo: 'Políticas',
        contenido: `
          <h2>Políticas organizacionales</h2>
          <p>Nuestras políticas establecen los principios y límites dentro de los cuales operamos. Son documentos vivos que se revisan y actualizan al menos una vez al año.</p>
          <h3>Políticas vigentes</h3>
          <ul>
            <li><strong>Política de privacidad</strong> — tratamiento de datos personales conforme a la legislación aplicable.</li>
            <li><strong>Política de seguridad de la información</strong> — controles técnicos y organizacionales para proteger activos de información.</li>
            <li><strong>Política de uso aceptable</strong> — normas para el uso de sistemas, herramientas y recursos corporativos.</li>
            <li><strong>Política de gestión de proveedores</strong> — criterios de selección, evaluación y relación con proveedores y partners.</li>
            <li><strong>Política de accesibilidad</strong> — compromiso con el desarrollo de productos accesibles conforme a WCAG 2.1 nivel AA.</li>
          </ul>
          <blockquote>Todas las políticas están disponibles para clientes y colaboradores previa solicitud al equipo de cumplimiento.</blockquote>
        `
      },
    ]"
  />

  <OColapsables
    titulo="Preguntas sobre procesos"
    :items="[
      { pregunta: '¿Cómo puedo acceder a la documentación de procesos de mi proyecto?', respuesta: 'Cada proyecto cuenta con un repositorio de documentación compartida accesible desde el primer día. Tu account manager te entregará el acceso durante el onboarding.' },
      { pregunta: '¿Con qué frecuencia se actualizan las políticas?', respuesta: 'Todas las políticas se revisan formalmente al menos una vez al año, o antes si ocurre un cambio regulatorio o un incidente relevante que lo requiera.' },
      { pregunta: '¿Puedo solicitar una auditoría especial fuera del calendario regular?', respuesta: 'Sí. Los clientes con contrato Enterprise pueden solicitar auditorías ad hoc con un preaviso de 10 días hábiles. Consulta a tu account manager para coordinarlo.' },
      { pregunta: '¿Los estándares aplican también a los subcontratistas?', respuesta: 'Todos los proveedores y subcontratistas que participan en proyectos de clientes firman un acuerdo de confidencialidad y deben cumplir nuestros estándares mínimos de calidad y seguridad.' },
    ]"
  />
</template>
