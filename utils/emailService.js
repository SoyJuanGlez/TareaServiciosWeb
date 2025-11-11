const sgMail = require('@sendgrid/mail');
require('dotenv').config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

/**
 * Envía un correo de notificación cuando una tarea se completa
 * @param {Object} task - Objeto con la información de la tarea
 */

async function sendTaskCompletedEmail(task) {
    const msg = {
        to: process.env.TO_EMAIL, 
        from: process.env.FROM_EMAIL,
        subject: `Tarea completada: ${task.name}`,
        text: `La tarea "${task.name}" ha sido marcada como completada.`,
        html: `
        <h2>Tarea completada!</h2>
        <p><strong>${task.name}</strong> ha sido marcada como completada.</p>
        <p>ID: ${task.id}</p>
        <p>Estado: ${task.completed ? 'Completada' : 'Pendiente'}</p>
        `,
    };

    try {
        await sgMail.send(msg);
        console.log(`Correo enviado correctamente a ${process.env.TO_EMAIL}`);
    } catch (error) {
        console.error('Error al enviar correo:', error);
    }
}

module.exports = { sendTaskCompletedEmail };
