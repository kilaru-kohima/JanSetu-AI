package com.jansetu.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.jansetu.backend.entity.Scheme;
import com.jansetu.backend.repository.SchemeRepository;

@Service
public class SchemeService {

    private final SchemeRepository repository;

    public SchemeService(SchemeRepository repository) {
        this.repository = repository;
    }

    public List<Scheme> getAllSchemes() {
        return repository.findAll();
    }

    public List<Scheme> getSchemesByCategory(String category) {
        return repository.findByCategoryIgnoreCase(category.trim());
    }
}