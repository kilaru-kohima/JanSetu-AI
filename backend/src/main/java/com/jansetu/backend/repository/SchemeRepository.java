package com.jansetu.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jansetu.backend.entity.Scheme;

public interface SchemeRepository
        extends JpaRepository<Scheme, Long> {

    List<Scheme> findByCategoryIgnoreCase(String category);
}