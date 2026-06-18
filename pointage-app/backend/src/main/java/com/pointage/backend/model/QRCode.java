package com.pointage.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "qrcodes")
public class QRCode {

    @Id
    private String id;

    private String code;
    private LocalDateTime dateExpiration;
    private boolean actif = true;
    private LocalDateTime createdAt = LocalDateTime.now();
}