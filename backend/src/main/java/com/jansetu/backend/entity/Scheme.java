package com.jansetu.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "schemes")
public class Scheme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String nameTelugu;

    @Column(length = 2000)
    private String description;

    @Column(length = 2000)
    private String descriptionTelugu;

    private String category;

    private String eligibility;

    private String officialLink;

    public Scheme() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getNameTelugu() {
        return nameTelugu;
    }

    public void setNameTelugu(String nameTelugu) {
        this.nameTelugu = nameTelugu;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDescriptionTelugu() {
        return descriptionTelugu;
    }

    public void setDescriptionTelugu(String descriptionTelugu) {
        this.descriptionTelugu = descriptionTelugu;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getEligibility() {
        return eligibility;
    }

    public void setEligibility(String eligibility) {
        this.eligibility = eligibility;
    }

    public String getOfficialLink() {
        return officialLink;
    }

    public void setOfficialLink(String officialLink) {
        this.officialLink = officialLink;
    }
}