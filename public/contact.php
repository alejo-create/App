<?php
// contact.php

// Solo permitir solicitudes POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Obtener los campos del formulario y eliminar espacios en blanco
    $name = strip_tags(trim($_POST["name"]));
    $name = str_replace(array("\r","\n"),array(" "," "),$name);
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $message = trim($_POST["message"]);

    // Verificar que los datos se enviaron correctamente
    if ( empty($name) OR empty($message) OR !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        // Establecer un código de respuesta 400 (solicitud incorrecta) y salir
        http_response_code(400);
        echo "Por favor completa el formulario y vuelve a intentarlo.";
        exit;
    }

    // Establecer la dirección de correo electrónico del destinatario.
    // IMPORTANTE: Asegúrate de que este correo sea correcto.
    $recipient = "alejo@dataproconsulting.io";

    // Establecer el asunto del correo electrónico.
    $subject = "Nuevo contacto de $name desde Datapro Web";

    // Construir el contenido del correo electrónico.
    $email_content = "Nombre: $name\n";
    $email_content .= "Email: $email\n\n";
    $email_content .= "Mensaje:\n$message\n";

    // Construir los encabezados del correo electrónico.
    $email_headers = "From: $name <$email>";

    // Enviar el correo electrónico.
    if (mail($recipient, $subject, $email_content, $email_headers)) {
        // Establecer un código de respuesta 200 (ok).
        http_response_code(200);
        echo "¡Gracias! Tu mensaje ha sido enviado.";
    } else {
        // Establecer un código de respuesta 500 (error interno del servidor).
        http_response_code(500);
        echo "Oops! Algo salió mal y no pudimos enviar tu mensaje.";
    }

} else {
    // No es una solicitud POST, establecer un código de respuesta 403 (prohibido).
    http_response_code(403);
    echo "Hubo un problema con tu envío, por favor intenta de nuevo.";
}
?>
