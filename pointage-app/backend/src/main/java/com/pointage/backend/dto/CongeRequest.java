package com.pointage.backend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class CongeRequest {
    private LocalDate dateDebut;
    private LocalDate dateFin;
    private String type;
    private String motif;
}