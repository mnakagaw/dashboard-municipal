<?php
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);
$prompt = is_array($data) ? ($data["prompt"] ?? "") : "";
$openaiKey = getenv("OPENAI_API_KEY") ?: "";

if ($openaiKey === "") {
    http_response_code(503);
    echo json_encode(["error" => "OPENAI_API_KEY is not configured on the server."]);
    exit;
}

if (!is_string($prompt) || trim($prompt) === "") {
    http_response_code(400);
    echo json_encode(["error" => "A non-empty prompt is required."]);
    exit;
}

$ch = curl_init("https://api.openai.com/v1/chat/completions");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . $openaiKey,
]);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "model" => "gpt-4o-mini",
    "messages" => [
        ["role" => "user", "content" => $prompt],
    ],
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
if ($response === false) {
    http_response_code(502);
    echo json_encode(["error" => "The OpenAI request failed."]);
} else {
    echo $response;
}
curl_close($ch);

