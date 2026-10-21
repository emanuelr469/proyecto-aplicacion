<script setup>
import { computed, ref } from 'vue'

const role = ref('Profesor')
const page = ref('Inicio')
const userName = ref('Juan Pérez')
const loggedIn = ref(true)
const loginUser = ref('')
const loginPassword = ref('')
const loginRole = ref('Profesor')
const notice = ref('')
const evaluationTitle = ref('')
const evaluationDescription = ref('')
const questionText = ref('')
const questionType = ref('Opción múltiple')
const questionAnswer = ref('')
const questions = ref([
  { id: 1, text: '¿Cuál es la salida del siguiente código?', type: 'Opción múltiple', answer: '14' },
  { id: 2, text: '¿Qué hace la función return?', type: 'Respuesta corta', answer: 'Devuelve un valor' },
  { id: 3, text: '¿Qué significa HTML?', type: 'Respuesta corta', answer: 'HyperText Markup Language' }
])
const evaluations = ref([
  { id: 1, title: 'Programación en Python', date: '25 oct. 2026', status: 'Pendiente', questions: 20 },
  { id: 2, title: 'Matemáticas', date: '28 oct. 2026', status: 'Pendiente', questions: 20 },
  { id: 3, title: 'Base de Datos', date: '30 oct. 2026', status: 'Completada', questions: 20 }
])
const submissions = ref([])
const selectedEvaluation = ref(null)
const quizIndex = ref(0)
const quizAnswers = ref({})
const quizFinished = ref(false)
const uploadedFile = ref(null)

const navItems = computed(() => role.value === 'Profesor'
  ? ['Inicio', 'Crear evaluación', 'Banco de preguntas', 'Mis evaluaciones', 'Ver alumnos', 'Entregas de código', 'Resultados']
  : ['Inicio', 'Mis evaluaciones', 'Resultados', 'Subir código'])

const stats = computed(() => role.value === 'Profesor'
  ? [{ label: 'Evaluaciones', value: evaluations.value.length, icon: '▣' }, { label: 'Preguntas', value: questions.value.length, icon: '☷' }, { label: 'Entregas', value: submissions.value.length, icon: '⇧' }, { label: 'Promedio general', value: '8.5', icon: '★' }]
  : [{ label: 'Disponibles', value: evaluations.value.filter(e => e.status === 'Pendiente').length, icon: '▣' }, { label: 'Realizadas', value: evaluations.value.filter(e => e.status === 'Completada').length, icon: '✓' }, { label: 'Mi promedio', value: '9.2', icon: '★' }])

function go(item) {
  page.value = item
  notice.value = ''
  if (item !== 'Resolver evaluación') quizFinished.value = false
}
function login() {
  if (!loginUser.value.trim() || !loginPassword.value.trim()) {
    notice.value = 'Escribe tu usuario y contraseña para continuar.'
    return
  }
  role.value = loginRole.value
  userName.value = loginUser.value.trim()
  loggedIn.value = true
  page.value = 'Inicio'
  notice.value = 'Sesión de demostración iniciada. Todavía no valida contra el servidor.'
}
function logout() {
  loggedIn.value = false
  loginPassword.value = ''
  page.value = 'Inicio'
  notice.value = ''
}
function createEvaluation() {
  if (!evaluationTitle.value.trim()) {
    notice.value = 'Escribe un título para la evaluación.'
    return
  }
  evaluations.value.unshift({
    id: Date.now(),
    title: evaluationTitle.value.trim(),
    date: new Date().toLocaleDateString('es-UY', { day: '2-digit', month: 'short', year: 'numeric' }),
    status: 'Pendiente',
    questions: Math.min(20, questions.value.length)
  })
  notice.value = 'Evaluación creada en esta demostración. Más adelante la guardaremos en MySQL.'
  evaluationTitle.value = ''
  evaluationDescription.value = ''
}
function addQuestion() {
  if (!questionText.value.trim() || !questionAnswer.value.trim()) {
    notice.value = 'Completa la pregunta y su respuesta correcta.'
    return
  }
  if (questions.value.length >= 50) {
    notice.value = 'El banco admite como máximo 50 preguntas.'
    return
  }
  questions.value.push({ id: Date.now(), text: questionText.value.trim(), type: questionType.value, answer: questionAnswer.value.trim() })
  questionText.value = ''
  questionAnswer.value = ''
  notice.value = 'Pregunta agregada al banco de demostración.'
}
function startEvaluation(evaluation) {
  selectedEvaluation.value = evaluation
  // Mezcla una copia de las preguntas y selecciona hasta 20.
  const shuffled = [...questions.value].sort(() => Math.random() - 0.5)
  selectedEvaluation.value = { ...evaluation, selectedQuestions: shuffled.slice(0, Math.min(20, shuffled.length)) }
  quizIndex.value = 0
  quizAnswers.value = {}
  quizFinished.value = false
  page.value = 'Resolver evaluación'
}
function nextQuestion() {
  if (quizIndex.value < selectedEvaluation.value.selectedQuestions.length - 1) quizIndex.value++
  else finishQuiz()
}
function finishQuiz() {
  quizFinished.value = true
  const total = selectedEvaluation.value.selectedQuestions.length
  const score = total ? Math.round((Object.keys(quizAnswers.value).length / total) * 10 * 10) / 10 : 0
  selectedEvaluation.value.status = 'Completada'
  selectedEvaluation.value.score = score
  notice.value = 'Entrega registrada solo en esta demostración. La corrección real se conectará al servidor.'
}
function onFileChange(event) {
  uploadedFile.value = event.target.files?.[0] || null
}
function submitFile() {
  if (!uploadedFile.value) {
    notice.value = 'Selecciona primero un archivo.'
    return
  }
  submissions.value.unshift({ id: Date.now(), student: userName.value, file: uploadedFile.value.name, date: new Date().toLocaleDateString('es-UY'), status: 'Pendiente' })
  notice.value = 'Archivo añadido a la lista de demostración; aún no se ha subido al servidor.'
  uploadedFile.value = null
}
function reviewSubmission(submission) {
  submission.status = 'Revisado'
  notice.value = `Marcaste ${submission.file} como revisado en esta demostración.`
}
function suggestCorrection() {
  notice.value = 'La corrección automática todavía no está conectada. La implementaremos en el servidor para no exponer claves de IA en el navegador.'
}
</script>

<template>
  <div v-if="!loggedIn" class="login-page">
    <section class="login-brand">
      <div class="brand-mark">✦</div>
      <h1>EvaluaIA</h1>
      <p class="brand-subtitle">Sistema de Evaluaciones con IA</p>
      <div class="brand-art"><span>⌘</span><span>▱</span><span>⌁</span></div>
      <h2>Evalúa hoy,<br>construye tu mañana.</h2>
      <p>Una plataforma educativa para profesores y alumnos.</p>
    </section>
    <section class="login-form-wrap">
      <form class="login-form" @submit.prevent="login">
        <div class="eyebrow">BIENVENIDO A EVALU AIA</div>
        <h2>Iniciar sesión</h2>
        <p>Selecciona tu rol y accede al sistema.</p>
        <div class="role-choice">
          <button type="button" :class="{ chosen: loginRole === 'Profesor' }" @click="loginRole = 'Profesor'">♙<span>Profesor</span></button>
          <button type="button" :class="{ chosen: loginRole === 'Alumno' }" @click="loginRole = 'Alumno'">🎓<span>Alumno</span></button>
        </div>
        <label>Usuario<input v-model="loginUser" autocomplete="username" placeholder="Ingresa tu usuario"></label>
        <label>Contraseña<input v-model="loginPassword" type="password" autocomplete="current-password" placeholder="Ingresa tu contraseña"></label>
        <button class="primary full" type="submit">Entrar <span>→</span></button>
        <p class="hint">Vista de demostración: cualquier usuario y contraseña no vacíos permiten entrar.</p>
        <p v-if="notice" class="notice">{{ notice }}</p>
      </form>
    </section>
  </div>

  <div v-else class="app-shell">
    <aside class="sidebar">
      <div class="brand"><span class="brand-icon">✦</span><span>EvaluaIA<small>EDUCACIÓN INTELIGENTE</small></span></div>
      <div class="profile">
        <div class="avatar">{{ userName.charAt(0).toUpperCase() }}</div>
        <div><strong>{{ userName }}</strong><small>{{ role }}</small></div>
      </div>
      <div class="nav-label">MENÚ PRINCIPAL</div>
      <button v-for="item in navItems" :key="item" class="nav-item" :class="{ active: page === item }" @click="go(item)">
        <span class="nav-icon">{{ ({'Inicio':'⌂','Crear evaluación':'＋','Banco de preguntas':'☷','Mis evaluaciones':'▣','Ver alumnos':'♙','Entregas de código':'⇧','Resultados':'▤','Subir código':'⇧'})[item] || '•' }}</span>{{ item }}
      </button>
      <div class="sidebar-bottom">
        <div class="ai-mini"><span>✧</span><strong>EvaluaIA Assistant</strong><small>Tu espacio de aprendizaje</small></div>
        <button class="nav-item" @click="logout"><span class="nav-icon">↪</span>Cerrar sesión</button>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <div class="mobile-brand">✦ EvaluaIA</div>
        <div class="crumb">Plataforma <span>/</span> {{ page }}</div>
        <div class="top-actions"><span class="today">{{ new Date().toLocaleDateString('es-UY', { day: '2-digit', month: 'short', year: 'numeric' }) }}</span><button class="icon-button" title="Notificaciones" @click="notice = 'No tienes notificaciones nuevas.'">♧</button><div class="avatar small-avatar">{{ userName.charAt(0).toUpperCase() }}</div></div>
      </header>

      <div class="content">
        <div v-if="notice" class="notice-banner"><span>ⓘ</span>{{ notice }}<button @click="notice = ''">×</button></div>

        <template v-if="page === 'Inicio'">
          <div class="welcome-row">
            <div><div class="eyebrow">TU ESPACIO DE APRENDIZAJE</div><h1>Hola, {{ userName }} <span class="wave">✦</span></h1><p>{{ role === 'Profesor' ? 'Crea evaluaciones, revisa entregas y acompaña el progreso de tus alumnos.' : 'Consulta tus evaluaciones, revisa tus resultados y entrega tus trabajos.' }}</p></div>
            <div class="welcome-orb">✧<span>AI</span></div>
          </div>
          <div class="stats-grid">
            <article v-for="stat in stats" :key="stat.label" class="stat-card"><div class="stat-icon">{{ stat.icon }}</div><div><small>{{ stat.label }}</small><strong>{{ stat.value }}</strong></div><span class="stat-arrow">↗</span></article>
          </div>
          <div class="section-heading"><div><h2>Acciones rápidas</h2><p>Accede rápidamente a las herramientas principales.</p></div><span class="subtle-pill">PANEL {{ role.toUpperCase() }}</span></div>
          <div class="action-grid">
            <button v-for="action in (role === 'Profesor' ? [{title:'Crear evaluación',desc:'Diseña una nueva evaluación',icon:'＋',target:'Crear evaluación',tone:'purple'},{title:'Banco de preguntas',desc:'Administra hasta 50 preguntas',icon:'☷',target:'Banco de preguntas',tone:'blue'},{title:'Ver alumnos',desc:'Consulta el progreso de tus alumnos',icon:'♙',target:'Ver alumnos',tone:'green'},{title:'Revisar entregas',desc:'Evalúa los códigos enviados',icon:'⇧',target:'Entregas de código',tone:'orange'}] : [{title:'Mis evaluaciones',desc:'Consulta las pruebas disponibles',icon:'▣',target:'Mis evaluaciones',tone:'purple'},{title:'Ver resultados',desc:'Consulta tus calificaciones',icon:'▤',target:'Resultados',tone:'green'},{title:'Subir código',desc:'Entrega tus archivos y proyectos',icon:'⇧',target:'Subir código',tone:'blue'}])" :key="action.title" class="action-card" @click="go(action.target)"><span class="action-icon" :class="action.tone">{{ action.icon }}</span><span class="action-copy"><strong>{{ action.title }}</strong><small>{{ action.desc }}</small></span><span class="card-arrow">↗</span></button>
          </div>
          <section class="panel table-panel">
            <div class="panel-heading"><div><h2>{{ role === 'Profesor' ? 'Evaluaciones recientes' : 'Próximas evaluaciones' }}</h2><p>Resumen de tus actividades.</p></div><button class="text-button" @click="go('Mis evaluaciones')">Ver todas →</button></div>
            <div class="table-wrap"><table><thead><tr><th>Título</th><th>Fecha</th><th>Estado</th><th>Acción</th></tr></thead><tbody><tr v-for="evaluation in evaluations.slice(0, 4)" :key="evaluation.id"><td><strong>{{ evaluation.title }}</strong></td><td>{{ evaluation.date }}</td><td><span class="status" :class="evaluation.status === 'Completada' ? 'done' : 'pending'">{{ evaluation.status }}</span></td><td><button class="small-button" @click="role === 'Alumno' ? startEvaluation(evaluation) : go('Resultados')">{{ role === 'Alumno' ? 'Comenzar' : 'Revisar' }}</button></td></tr></tbody></table></div>
          </section>
        </template>

        <template v-else-if="page === 'Crear evaluación'">
          <div class="page-heading"><div class="eyebrow">GESTIÓN DE EVALUACIONES</div><h1>Crear evaluación</h1><p>Configura una nueva prueba para tus alumnos.</p></div>
          <section class="panel form-panel"><div class="step-line"><span class="step active">1 <small>Información</small></span><i></i><span class="step">2 <small>Preguntas</small></span><i></i><span class="step">3 <small>Configuración</small></span></div><form @submit.prevent="createEvaluation"><label>Título de la evaluación<input v-model="evaluationTitle" placeholder="Ej. Programación en Python" required></label><label>Descripción<textarea v-model="evaluationDescription" rows="4" placeholder="Describe los temas que se evaluarán..."></textarea></label><div class="two-fields"><label>Fecha de aplicación<input type="date"></label><label>Tiempo límite (minutos)<input type="number" min="1" value="60"></label></div><div class="form-footer"><button class="secondary" type="button" @click="go('Inicio')">Cancelar</button><button class="primary" type="submit">Crear evaluación →</button></div></form></section>
        </template>

        <template v-else-if="page === 'Banco de preguntas'">
          <div class="page-heading heading-with-button"><div><div class="eyebrow">CONTENIDO DE LAS PRUEBAS</div><h1>Banco de preguntas</h1><p>Agrega y administra hasta 50 preguntas.</p></div><span class="counter">{{ questions.length }} / 50 preguntas</span></div>
          <section class="panel form-panel"><h2>Agregar pregunta</h2><form @submit.prevent="addQuestion"><label>Pregunta<textarea v-model="questionText" rows="2" placeholder="Escribe aquí la pregunta..." required></textarea></label><div class="two-fields"><label>Tipo<select v-model="questionType"><option>Opción múltiple</option><option>Respuesta corta</option><option>Verdadero/Falso</option><option>Código</option></select></label><label>Respuesta correcta<input v-model="questionAnswer" placeholder="Respuesta esperada" required></label></div><button class="primary" type="submit">＋ Agregar pregunta</button></form></section>
          <section class="panel table-panel"><div class="panel-heading"><div><h2>Preguntas guardadas</h2><p>Estas preguntas son datos de demostración mientras conectamos MySQL.</p></div></div><div class="table-wrap"><table><thead><tr><th>#</th><th>Pregunta</th><th>Tipo</th><th>Respuesta esperada</th></tr></thead><tbody><tr v-for="(q, index) in questions" :key="q.id"><td>{{ index + 1 }}</td><td>{{ q.text }}</td><td>{{ q.type }}</td><td>{{ q.answer }}</td></tr></tbody></table></div></section>
        </template>

        <template v-else-if="page === 'Mis evaluaciones'">
          <div class="page-heading"><div class="eyebrow">EVALUACIONES</div><h1>Mis evaluaciones</h1><p>{{ role === 'Profesor' ? 'Consulta las pruebas que has creado.' : 'Elige una evaluación disponible para comenzar.' }}</p></div>
          <section class="panel table-panel"><div class="table-wrap"><table><thead><tr><th>Evaluación</th><th>Fecha</th><th>Preguntas</th><th>Estado</th><th>Acción</th></tr></thead><tbody><tr v-for="e in evaluations" :key="e.id"><td><strong>{{ e.title }}</strong></td><td>{{ e.date }}</td><td>{{ e.questions }}</td><td><span class="status" :class="e.status === 'Completada' ? 'done' : 'pending'">{{ e.status }}</span></td><td><button class="small-button" @click="role === 'Alumno' ? startEvaluation(e) : go('Resultados')">{{ role === 'Alumno' ? 'Comenzar' : 'Ver resultados' }}</button></td></tr></tbody></table></div></section>
        </template>

        <template v-else-if="page === 'Resolver evaluación'">
          <div class="page-heading"><div class="eyebrow">MODO EVALUACIÓN</div><h1>{{ selectedEvaluation?.title }}</h1><p>Responde las preguntas y revisa tus respuestas antes de finalizar.</p></div>
          <section v-if="selectedEvaluation && !quizFinished" class="panel quiz-panel"><div class="quiz-top"><span>Pregunta {{ quizIndex + 1 }} de {{ selectedEvaluation.selectedQuestions.length }}</span><span class="status pending">En progreso</span></div><div class="progress"><span :style="{width: ((quizIndex + 1) / selectedEvaluation.selectedQuestions.length * 100) + '%'}"></span></div><h2>{{ selectedEvaluation.selectedQuestions[quizIndex].text }}</h2><template v-if="selectedEvaluation.selectedQuestions[quizIndex].type === 'Opción múltiple'"><label v-for="option in ['14','20','11','12']" :key="option" class="answer-option"><input type="radio" :name="'q' + quizIndex" :value="option" v-model="quizAnswers[quizIndex]">{{ option }}</label></template><textarea v-else v-model="quizAnswers[quizIndex]" rows="4" placeholder="Escribe tu respuesta..."></textarea><div class="form-footer"><button class="secondary" :disabled="quizIndex === 0" @click="quizIndex--">← Anterior</button><button class="primary" @click="nextQuestion">{{ quizIndex === selectedEvaluation.selectedQuestions.length - 1 ? 'Finalizar evaluación' : 'Siguiente →' }}</button></div></section>
          <section v-else class="panel form-panel"><div class="success-mark">✓</div><h2>Evaluación finalizada</h2><p>Tu entrega quedó registrada en esta demostración. La nota real se calculará al conectar la corrección con el servidor.</p><button class="primary" @click="go('Resultados')">Ver resultados</button></section>
        </template>

        <template v-else-if="page === 'Subir código'">
          <div class="page-heading"><div class="eyebrow">ENTREGA DE TRABAJOS</div><h1>Subir código o archivo</h1><p>Entrega tus proyectos para que el profesor los revise.</p></div>
          <section class="panel form-panel"><label class="upload-zone"><span class="upload-icon">⇧</span><strong>Selecciona un archivo</strong><small>Formatos sugeridos: .py, .java, .cs, .cpp, .html, .css, .js o .zip</small><input type="file" accept=".py,.java,.cs,.cpp,.html,.css,.js,.zip" @change="onFileChange"></label><p v-if="uploadedFile" class="file-picked">Archivo seleccionado: {{ uploadedFile.name }}</p><button class="primary" @click="submitFile">Enviar entrega</button></section>
          <section class="panel table-panel"><div class="panel-heading"><div><h2>Mis entregas</h2><p>Historial local de esta demostración.</p></div></div><div v-if="submissions.length" class="table-wrap"><table><thead><tr><th>Archivo</th><th>Fecha</th><th>Estado</th></tr></thead><tbody><tr v-for="s in submissions" :key="s.id"><td>{{ s.file }}</td><td>{{ s.date }}</td><td><span class="status pending">{{ s.status }}</span></td></tr></tbody></table></div><p v-else class="empty-state">Todavía no has entregado archivos.</p></section>
        </template>

        <template v-else-if="page === 'Entregas de código'">
          <div class="page-heading"><div class="eyebrow">REVISIÓN DE TRABAJOS</div><h1>Entregas de código</h1><p>Consulta las entregas enviadas por los alumnos.</p></div>
          <section class="panel table-panel"><div v-if="submissions.length" class="table-wrap"><table><thead><tr><th>Alumno</th><th>Archivo</th><th>Fecha</th><th>Estado</th><th>Acción</th></tr></thead><tbody><tr v-for="s in submissions" :key="s.id"><td>{{ s.student }}</td><td>{{ s.file }}</td><td>{{ s.date }}</td><td><span class="status" :class="s.status === 'Revisado' ? 'done' : 'pending'">{{ s.status }}</span></td><td><button class="small-button" @click="reviewSubmission(s)">Marcar revisado</button></td></tr></tbody></table></div><p v-else class="empty-state">Todavía no hay entregas en esta demostración.</p></section>
        </template>

        <template v-else-if="page === 'Ver alumnos'">
          <div class="page-heading"><div class="eyebrow">COMUNIDAD</div><h1>Alumnos</h1><p>Resumen de estudiantes de ejemplo.</p></div>
          <section class="panel table-panel"><div class="table-wrap"><table><thead><tr><th>Alumno</th><th>Evaluaciones completadas</th><th>Promedio</th><th>Estado</th></tr></thead><tbody><tr><td>Ana López</td><td>4</td><td>9.2</td><td><span class="status done">Activo</span></td></tr><tr><td>Luis García</td><td>3</td><td>8.4</td><td><span class="status done">Activo</span></td></tr><tr><td>María Torres</td><td>2</td><td>7.8</td><td><span class="status pending">En progreso</span></td></tr></tbody></table></div></section>
        </template>

        <template v-else-if="page === 'Resultados'">
          <div class="page-heading"><div class="eyebrow">RENDIMIENTO</div><h1>Resultados y corrección</h1><p>Consulta calificaciones y revisa sugerencias de corrección automática.</p></div>
          <div class="stats-grid result-stats"><article class="stat-card"><div class="stat-icon">♙</div><div><small>Alumnos</small><strong>12</strong></div></article><article class="stat-card"><div class="stat-icon green">✓</div><div><small>Aprobados</small><strong>10</strong></div></article><article class="stat-card"><div class="stat-icon orange">!</div><div><small>Reprobados</small><strong>2</strong></div></article><article class="stat-card"><div class="stat-icon">★</div><div><small>Promedio</small><strong>8.7</strong></div></article></div>
          <section class="panel table-panel"><div class="panel-heading"><div><h2>Corrección automática</h2><p>La corrección automática ayudará con respuestas objetivas; el profesor conserva la decisión final.</p></div><button class="primary" @click="suggestCorrection">Probar corrección</button></div><div class="ai-explain"><span class="ai-star">✧</span><div><strong>Asistente de corrección</strong><p>Cuando conectemos el servidor, podrá comparar respuestas objetivas y solicitar sugerencias de IA para respuestas abiertas. No se enviarán claves secretas al navegador.</p></div></div><div class="table-wrap"><table><thead><tr><th>Alumno</th><th>Evaluación</th><th>Nota</th><th>Estado</th></tr></thead><tbody><tr><td>Ana López</td><td>Programación en Python</td><td>10</td><td><span class="status done">Aprobado</span></td></tr><tr><td>Luis García</td><td>Programación en Python</td><td>8</td><td><span class="status done">Aprobado</span></td></tr><tr><td>María Torres</td><td>Programación en Python</td><td>5</td><td><span class="status pending">Revisar</span></td></tr></tbody></table></div></section>
        </template>

        <footer>© 2026 EvaluaIA <span>Hecho para aprender mejor ✦</span></footer>
      </div>
    </main>
  </div>
</template>
