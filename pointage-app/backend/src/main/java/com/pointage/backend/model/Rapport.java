package com.pointage.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Document(collection = "rapports")
public class Rapport {

    @Id
    private String id;

    private String userId;
    private LocalDate periodeDebut;
    private LocalDate periodeFin;
    private int heuresTotal;
    private int joursPresent;
    private int joursAbsent;
    private int retards;
    private LocalDateTime generatedAt = LocalDateTime.now();
}