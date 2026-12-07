package com.jansetu.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.jansetu.backend.entity.Scheme;
import com.jansetu.backend.service.SchemeService;

@RestController
@RequestMapping("/api/schemes")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:5173}")
public class SchemeController {

    private final SchemeService service;

    public SchemeController(SchemeService service) {
        this.service = service;
    }

    @GetMapping
    public List<Scheme> getAllSchemes() {
        return service.getAllSchemes();
    }

    @GetMapping("/category/{category}")
    public List<Scheme> getSchemesByCategory(
            @PathVariable String category) {
        return service.getSchemesByCategory(category);
    }
}