package com.pointage.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Document(collection = "conges")
public class Conge {

    @Id
    private String id;

    private String userId;
    private LocalDate dateDebut;
    private LocalDate dateFin;
    private String type; // "ANNUEL", "MALADIE", "EXCEPTIONNEL"
    private String statut; // "EN_ATTENTE", "VALIDE", "REFUSE"
    private String motif;
    private String commentaireAdmin;
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;
}