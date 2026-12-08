
package com.jansetu.backend.controller;

import java.util.Map;
import java.util.ArrayDeque;
import java.util.Deque;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClientResponseException;

import com.jansetu.backend.service.GeminiService;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:5173}")
public class ChatController {

    private final GeminiService geminiService;

    private static final int MAX_REQUESTS = 10;
    private static final long WINDOW_MS = 60000;

    private final Deque<Long> requestTimes = new ArrayDeque<>();

    public ChatController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    private synchronized boolean allowRequest() {

        long now = System.currentTimeMillis();

        while (!requestTimes.isEmpty()
                && now - requestTimes.peekFirst() >= WINDOW_MS) {
            requestTimes.removeFirst();
        }

        if (requestTimes.size() >= MAX_REQUESTS) {
            return false;
        }

        requestTimes.addLast(now);
        return true;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> chat(
            @RequestBody Map<String, String> request) {

        String question = request.get("question");
        String language = request.getOrDefault("language", "en");

        if (question == null || question.isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("answer",
                            "Please enter a question."));
        }

        if (question.length() > 1000) {
            return ResponseEntity.badRequest()
                    .body(Map.of("answer",
                            "Question is too long."));
        }

        if (!"en".equals(language) && !"te".equals(language)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("answer",
                            "Unsupported language."));
        }

        if (!allowRequest()) {
            return ResponseEntity.status(429)
                    .header("Retry-After", "60")
                    .body(Map.of("answer",
                            "Too many requests. Please try again later."));
        }

        try {

            String answer = geminiService.askGemini(
                    question.trim(), language);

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
                            "AI service request failed."));

        } catch (Exception e) {

            return ResponseEntity.status(503)
                    .body(Map.of("answer",
                            "AI assistant is temporarily unavailable."));
        }
    }
}
