# UADE Tracker

App web (instalable como PWA) para seguir la cursada en la UADE: materias del cuatrimestre, horarios, parciales y finales, y el avance en el plan de la carrera.

## Funcionalidades

- **Dashboard**: horario de hoy y cuenta regresiva a la próxima evaluación.
- **Materias**: materias por cuatrimestre, con sus evaluaciones y notas.
- **Calendario**: vista semanal y mensual; alerta de superposición de horarios; exportación a calendario (`.ics`).
- **Exámenes** y **Timeline** del cuatrimestre.
- **Carrera**: plan de estudios y materias aprobadas.
- Login con Google o email (Firebase Auth); los datos se sincronizan con Firestore y funcionan offline.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · Firebase (Auth + Firestore) · vite-plugin-pwa

## Correr en local

```bash
npm install
npm run dev
```

## Seguridad

La configuración de Firebase en `src/firebase.ts` es pública por diseño. Lo que protege los datos son las reglas de `firestore.rules`: cada usuario solo puede leer y escribir lo suyo (`users/{uid}/...`). Si se modifican, publicarlas desde Firebase Console → Firestore Database → Rules, o con `npx firebase-tools deploy --only firestore:rules`.
