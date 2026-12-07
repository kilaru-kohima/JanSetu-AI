package com.jansetu.backend.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClientResponseException;

import com.jansetu.backend.service.GeminiService;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:5173}")
public class ChatController {

    private final GeminiService geminiService;

    public ChatController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> chat(
            @RequestBody Map<String, String> request) {

        String question = request.get("question");
        String language = request.getOrDefault("language", "en");

        if (question == null || question.isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("answer", "Please enter a question."));
        }

        if (question.length() > 1000) {
            return ResponseEntity.badRequest()
                    .body(Map.of("answer", "Question is too long."));
        }

        try {

            String answer = geminiService.askGemini(
                    question, language);

            return ResponseEntity.ok(
                    Map.of("answer", answer));

        } catch (RestClientResponseException e) {

            if (e.getStatusCode().value() == 429) {
                return ResponseEntity.status(429)
                        .body(Map.of("answer",
                                "AI usage limit reached. Please try again later."));
            }

            return ResponseEntity.status(502)
                    .body(Map.of("answer",
                            "Gemini API request failed. Status: "
                            + e.getStatusCode().value()));

        } catch (Exception e) {

            return ResponseEntity.status(503)
                    .body(Map.of("answer",
                            "AI assistant is temporarily unavailable."));
        }
    }
}