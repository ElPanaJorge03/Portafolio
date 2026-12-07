# BRIEF — Portafolio de Jorge Jiménez

**Propietario:** Jorge Jiménez — Barranquilla, Colombia  
**Contexto:** Estudiante de Ingeniería de Sistemas (USB, 8.º semestre), freelancer, técnico de redes/infraestructura y fundador de JimBar.  
**Idioma:** Bilingüe con switch **ES / EN**.

---

## La frase ancla

> **Es la web donde** entras a un taller vivo que se comporta como un sistema en producción, ves en tiempo real que JimBar ya tiene clientes pagando y más de 1.000 reservas al mes, y entiendes que Jorge construye y opera sistemas completos — de la red al backend — que la gente usa de verdad.

---

## 1. Qué tiene que sentir quien entra

- **Tres palabras:** Capacidad, movimiento, oficio.
- **La escena:** Entrar a un taller donde alguien está trabajando de verdad — no a una sala de exhibición con todo pulido y quieto. Como entrar al cuarto de un técnico y ver herramientas usadas, proyectos a medio armar junto a otros terminados, y notar que esa persona no se especializa en una sola cosa: hoy cablea una red, mañana programa un backend, pasado arma una app.
- **Primera impresión buscada:** *"Este tipo resuelve cosas, en varios frentes, y las termina"* — no *"este tipo hizo un curso de diseño web"*.
- **Anti-referencia:** Nada de la vibe fría de portafolio-plantilla de LinkedIn. Vibe de alguien que construye porque le gusta construir, y da la casualidad de que también sabe venderlo.

---

## 2. Recorrido al bajar (una idea por tramo)

1. **Entrada (Hero):** Sin "Hola, soy Jorge" ni foto sonriendo. Algo en movimiento — código corriendo, una terminal, telemetría o señales de que el sistema está vivo. Una frase corta de taller tipo *"Construyo sistemas completos, de la red al backend."*  
   *Estado mental:* "Ah, este no es un portafolio de plantilla."
2. **Tramo 1 — Lo que hago (capacidades):** No una parrilla aburrida de iconos de tecnologías. Agrupado por lo que resuelve: desarrollo full-stack, redes/infraestructura, apps móviles (y ML/IA aplicada). Que se entienda rápido que no es de un solo carril.
3. **Tramo 2 — Proyectos reales (el corazón):** 3–4 proyectos fuertes, no diez. Con estructura clara en cada uno: problema, qué hizo, con qué, resultado o estado actual.
   - **JimBar** (protagonista — SaaS multi-tenant, negocio real corriendo)
   - **E-Commerce & Webs en producción** (ERYO, ArianiTejidos, Shady's Nails — negocios reales de clientes)
   - **Sistema de Predicción de Riesgo de Diabetes** (IA explicable con XGBoost + SHAP + MLflow + microservicios)
   - **JimMovie** (Kotlin/Compose — app viva que sigue usando hoy, ejemplo técnico distinto)
   *(Nota: La Venecosteña queda descartado por ahora porque sigue en desarrollo; revisar si Portal El Médico de tus Finanzas entra como mención o en una fase posterior).*  
   *Estado mental:* "Este tipo no solo programa, entiende negocios y entrega cosas que la gente usa."
4. **Tramo 3 — Quién soy (breve, humano):** Estudiante de Ingeniería de Sistemas en la USB, freelancer, autodidacta armando productos solo. Dos o tres líneas, no un ensayo. Humaniza sin romper el ritmo técnico.
5. **Cierre (Contacto):** Directo y sin fricción. Sin formularios largos ni Calendly.  
   *Estado mental final:* Confianza en que resuelve de punta a punta y tiene cosas reales corriendo, no tutoriales terminados.

---

## 3. El único momento que alguien le contaría a un amigo

Ver que **JimBar no es un proyecto de portafolio: es un negocio corriendo**, construido, vendido y operado solo:
- **9 clientes de pago reales**
- **+1.000 reservas al mes**
- **Cobro de suscripciones con Wompi** (firmas HMAC en webhooks, rate limiting)
- **Arquitectura multi-tenant real** con aislamiento de datos entre tenants y módulo propio de tickets

*"Este man tiene un SaaS con clientes de verdad, no es un proyecto de clase."*

Aquí va el mayor espacio, peso visual y narrativo de toda la página.

---

## 4. Qué hace esta web que ninguna otra hace

- **Widget en vivo conectado a la API real de JimBar:** `GET https://api.jimbar.online/api/public/stats` conectado en producción (solo lectura, caché 60s, rate limit `30/min` y `180/h`, cero PII) exponiendo `negocios_activos`, `reservas_mes`, `reservas_hoy` y `updated_at` en tiempo real, junto con sondeo HTTP real a los 4 servicios activos.
- **Proyectos presentados como paneles de estado de sistema (estilo monitoreo de infraestructura / Trionix):** no cards estáticas, sino estaciones de servicio con indicador `● operativo` / `● en desarrollo` / `● archivado`, estado/uptime, stack y acceso directo al producto vivo o repo.

---

## 5. Un solo mundo o varias escenas

**Un solo mundo continuo.** No cambiar paleta, tipografía ni piel entre secciones (eso rompe la ilusión de un sistema continuo operado por una sola persona).

Lo que cambia es el **zoom y el ritmo**:
- **Hero:** vista amplia del taller — todo en movimiento, overview.
- **Capacidades:** acercamiento a la mesa de herramientas.
- **Proyectos:** pararse frente a cada estación de trabajo (mismo lenguaje UI, mismos indicadores `● operativo`).
- **Quién soy:** girarse a ver al técnico, no cambiar de escenario.
- **Contacto:** la puerta de salida del mismo taller.

---

## 6. Material real disponible

### URLs en producción
- **JimBar:** `https://jimbar.online/`
- **ERYO:** `https://eryo.vercel.app/` (~1 año en producción)
- **ArianiTejidos:** `https://ariani.vercel.app/` (~4 meses en producción)
- **Shady's Nails:** `https://shadysnails.netlify.app/`
*(Perla Joyería y La Venecosteña quedan fuera por ahora).*

### Otros proyectos reales con material
- **Sistema de Predicción de Riesgo de Diabetes:** capturas reales disponibles (por incorporar al repo).
- **JimMovie (Kotlin/Compose):** app viva que Jorge usa hoy — capturas frescas por incorporar al repo.
- **La Venecosteña:** descartado por ahora (en desarrollo).

### Activos ya presentes en `public/`
- Capturas reales WebP: `/projects/jimbar.webp`, `/projects/eryo.webp`, `/projects/ariani.webp`, `/projects/perlajoyeria.webp`, `/projects/shadysnails.webp`
- Logos: `/jimbar-logo-square.png`, `/eryo-logo.jpeg`, `/shadys-nails-logo.svg`, `/vanefi-logo.svg`
- Foto: `/jorge-photo.webp`
- CV actualizado: `/cv_jorge_jimenez.pdf`

### Perfiles y contacto reales
- **WhatsApp:** `https://wa.me/573002728535`
- **Email:** `Jorgejimmartinez333@gmail.com`
- **GitHub:** `https://github.com/ElPanaJorge03`
- **LinkedIn:** `https://linkedin.com/in/jorgejim333`

---

## 7. Acción final única

- **CTA principal (misma frase exacta en hero y cierre):**
  - ES: **"Hablemos de tu proyecto"**
  - EN: **"Let's talk about your project"**
- **Destino:** WhatsApp directo (`https://wa.me/573002728535`) con mensaje precargado:
  - ES: *"Hola Jorge, vi tu portafolio y quiero hablar sobre un proyecto."*
  - EN: *"Hi Jorge, I saw your portfolio and I'd like to talk about a project."*
- **Canales secundarios (a mano, sin competir con el CTA):** Email, LinkedIn, GitHub y CV (PDF).

---

## 8. Dispositivos y perfil de visitantes

- **~65–70% Celular:** clientes locales (restaurantes, salones, joyerías, tiendas) que abren el link desde WhatsApp, Instagram o recomendación directa. Nunca abrirán el sitio en computador.
- **~30–35% Computador:** reclutadores y empresas que llegan desde el CV o LinkedIn y se quedan leyendo con más detalle.
- **Implicación obligatoria:** **Mobile-first real, diseñado como composición propia** — no el escritorio encogido. El CTA de WhatsApp, los paneles de estado tipo Trionix y el ritmo de scroll tienen que sentirse impecables primero en `375px`, y en `1440px` expandir densidad técnica y telemetría para quien quiera profundizar.
