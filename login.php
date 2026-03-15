<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['identifier']) && !empty($data['password'])) {
    $identifier = $data['identifier'];
    $password = $data['password'];

    $stmt = $pdo->prepare("SELECT * FROM users WHERE identifier = ?");
    $stmt->execute([$identifier]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password'])) {
        // Enlever le mot de passe avant d'envoyer les infos au front
        unset($user['password']);
        echo json_encode(["success" => true, "message" => "Connexion réussie !", "user" => $user]);
    } else {
        echo json_encode(["success" => false, "message" => "Identifiant ou mot de passe incorrect."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Veuillez remplir tous les champs."]);
}
?>