/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

// import {setGlobalOptions} from "firebase-functions";
// import {onRequest} from "firebase-functions/https";
import {onDocumentCreated} from "firebase-functions/v2/firestore";
import {defineSecret} from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import * as nodemailer from "nodemailer";

// Secure secrets (run firebase functions:secrets:set ...)
// firebase functions:secrets:set EMAIL_USER
// firebase functions:secrets:set EMAIL_PASS
const EMAIL_USER = defineSecret("EMAIL_USER");
const EMAIL_PASS = defineSecret("EMAIL_PASS");

// Start writing functions
// https://firebase.google.com/docs/functions/typescript

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
// setGlobalOptions({maxInstances: 10});

// export const helloWorld = onRequest((request, response) => {
// logger.info("Hello logs!", {structuredData: true});
// response.send("Hello from Firebase!");
// });

// Firestore trigger: fires when a new path doc is created
export const onPathCreated = onDocumentCreated(
  {
    document: "users/{userId}/paths/{pathId}",
    secrets: [EMAIL_USER, EMAIL_PASS],
  },
  async (event) => {
    const userId = event.params.userId;
    const pathId = event.params.pathId;
    const newData = event.data?.data();

    logger.info("Nuevo path creado", {
      userId,
      pathId,
      data: newData,
    });

    const recipients = collectEmails(newData);

    // Configure transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER.value(),
        pass: EMAIL_PASS.value(),
      },
    });

    // Build email
    const to = "jonathan.9129@gmail.com"; // or newData.email if stored
    const subject = `Nuevo path creado (${pathId})`;
    // const text = `Se ha creado un nuevo path:\n\n
    // ${JSON.stringify(newData, null, 2)}`;

    const html = buildEmailHTML(newData);

    try {
      await transporter.sendMail({
        from: `"AndarApp" <${EMAIL_USER.value()}>`,
        to,
        bcc: recipients.join(", "),
        subject,
        html,
      });

      logger.info("Correo enviado correctamente", {to, recipients, subject});
    } catch (error: any) {
      logger.error("Error enviando correo", {error: error.message});
    }
  }
);

/**
 * Construye el HTML completo del correo a partir de los datos recibidos.
 *
 * @param {Record<string, any>} newData - Datos del documento
 * creado en Firestore.
 * @return {string} HTML generado para el correo.
 */
function buildEmailHTML(newData: any) {
  return `
  <div style="
    font-family: Arial, Helvetica, sans-serif;
    background: #f5f6fa;
    padding: 20px;
    border-radius: 8px;
    color: #333;
    line-height: 1.6;
  ">

    <h2 style="text-align:center; color:#2c3e50;">
      Nuevo Path Creado
    </h2>

    <p>Se ha generado un nuevo registro con los siguientes datos:</p>

    ${renderCategorySection("🚶 Transporte", newData.transport)}
    ${renderCategorySection("🍽️ Gastronomía", newData.gastronomy)}
    ${renderCategorySection("🛎 Otros Servicios", newData.other_services)}

    <hr style="margin:25px 0; border:none; border-top:1px solid #ddd;" />

    <p style="font-size:14px;">
      <strong>ID del registro:</strong> ${newData.id || "(sin id)"}
    </p>

    <p style="font-size:14px;">
      <strong>Creado el:</strong> ${newData.createdAt ?
    new Date(newData.createdAt._seconds * 1000).toLocaleString() :
    "N/A"
}
    </p>
  </div>
  `;
}

/**
 * Renderiza una sección de categoría para el correo o plantilla.
 *
 * @param {string} title - Título de la sección que se mostrará.
 * @param {Record<string, any>} categoryData - Objeto con los datos
 * de la categoría.
 * @return {string} Cadena HTML generada para la sección.
 */
function renderCategorySection(title: any, categoryData: any) {
  if (!categoryData || typeof categoryData !== "object") return "";

  let html = `<h3 style="color:#2c3e50; margin-top:25px;">${title}</h3>`;

  for (const subcategory in categoryData) {
    if (Object.prototype.hasOwnProperty.call(categoryData, subcategory)) {
      html += `
      <h4 style="color:#34495e; margin-bottom:5px;">${subcategory}</h4>
      <ul style="padding-left:18px; margin-top:5px; margin-bottom:15px;">
    `;

      categoryData[subcategory].forEach((item: any) => {
        html += `
        <li style="margin-bottom:12px;">
          <strong>${item.name || "(Sin nombre)"}</strong><br/>
          📧 <strong>Email:</strong> ${item.email || "N/A"}<br/>
          🏷️ <strong>Categoría:</strong> ${item.category}<br/>
          🆔 <strong>ID:</strong> ${item.id}<br/>
          🖼️ <strong>Imagen:</strong> ${item.image}
        </li>
      `;
      });

      html += "</ul>";
    }
  }

  return html;
}

/**
 * Obtiene todos los correos a los que debe enviar la información.
 *
 * @param {any} newData - Todos los datos del nuevo path creado.
 * @return {string} Direcciones de correo electrónico para procesar.
 */
function collectEmails(newData: any) {
  const categories = ["transport", "gastronomy", "other_services"];
  const emails: string[] = [];

  for (const category of categories) {
    const categoryObj = newData[category];
    if (!categoryObj) continue;

    for (const sub in categoryObj) {
      if (Object.prototype.hasOwnProperty.call(categoryObj, sub)) {
        const items = categoryObj[sub];
        items.forEach((item: any) => {
          if (item.email) emails.push(item.email);
        });
      }
    }
  }

  return emails;
}
