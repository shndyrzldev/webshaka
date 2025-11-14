<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    $mail = new PHPMailer(true);

    try {
        // Konfigurasi server SMTP Hostinger
        //smtp = smtp.gmail.com 587 TLS
        //user = shakacrm025@gmail.com
        //pass = "rjvv aibe fvej jzuu"
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'shakacrm025@gmail.com'; // ganti dengan akun email yang kamu buat
        $mail->Password   = 'rjvv aibe fvej jzuu'; // isi dengan password akun email tadi
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        // Pengirim & penerima
        $mail->setFrom('noreply@shakateknoindo.com', 'STS Website');
        $mail->addAddress('Helmy.H@shakateknoindo.com');
        $mail->addReplyTo($email, $name);

        // Konten email
        $mail->isHTML(true);
        $mail->Subject = 'New Message from ShakaTekno Web';
        $mail->Body    = "
            <h3>You have received a new message from ShakaTekno Website</h3>
            <p><strong>Name:</strong> {$name}</p>
            <p><strong>Email:</strong> {$email}</p>
            <p><strong>Message:</strong><br>{$message}</p>
        ";

        $mail->send();
        echo "success";
    } catch (Exception $e) {
        echo "error: {$mail->ErrorInfo}";
    }
}
?>
