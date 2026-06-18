package com.pointage.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Document(collection = "pointages")
public class Pointage {

    @Id
    private String id;

    private String userId;
    private LocalDate date;
    private LocalDateTime heureEntree;
    private LocalDateTime heureSortie;
    private double latitude;
    private double longitude;
    private boolean zoneValide;
    private boolean qrValide;
    private String statut; // "PRESENT", "RETARD", "ABSENT"
    private String qrCodeId;
    private LocalDateTime createdAt = LocalDateTime.now();
}