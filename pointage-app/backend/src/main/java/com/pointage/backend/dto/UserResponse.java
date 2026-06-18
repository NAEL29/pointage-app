package com.pointage.backend.dto;

import com.pointage.backend.model.User;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class UserResponse {
    private String id;
    private String nom;
    private String prenom;
    private String email;
    private String role;
    private String telephone;
    private String poste;
    private boolean actif;
    private LocalDateTime createdAt;

    public static UserResponse from(User user) {
        UserResponse r = new UserResponse();
        r.setId(user.getId());
        r.setNom(user.getNom());
        r.setPrenom(user.getPrenom());
        r.setEmail(user.getEmail());
        r.setRole(user.getRole());
        r.setTelephone(user.getTelephone());
        r.setPoste(user.getPoste());
        r.setActif(user.isActif());
        r.setCreatedAt(user.getCreatedAt());
        return r;
    }
}
