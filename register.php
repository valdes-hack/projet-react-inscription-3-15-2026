<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['identifier']) && !empty($data['password'])) {
    $fullname = $data['fullName'] ?? '';
    $identifier = $data['identifier'];
    // Hachage sécurisé du mot de passe
    $password = password_hash($data['password'], PASSWORD_BCRYPT);

    // Vérifier si l'utilisateur existe déjà
    $check = $pdo->prepare("SELECT id FROM users WHERE identifier = ?");
    $check->execute([$identifier]);
    
    if ($check->rowCount() > 0) {
        echo json_encode(["success" => false, "message" => "Cet identifiant est déjà utilisé."]);
    } else {
        $stmt = $pdo->prepare("INSERT INTO users (fullname, identifier, password) VALUES (?, ?, ?)");
        if ($stmt->execute([$fullname, $identifier, $password])) {
            echo json_encode(["success" => true, "message" => "Inscription réussie !"]);
        } else {
            echo json_encode(["success" => false, "message" => "Erreur lors de l'enregistrement."]);
        }
    }
} else {
    echo json_encode(["success" => false, "message" => "Données incomplètes."]);
}
?>