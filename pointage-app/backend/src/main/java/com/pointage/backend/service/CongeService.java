package com.pointage.backend.service;

import com.pointage.backend.dto.CongeRequest;
import com.pointage.backend.model.Conge;
import com.pointage.backend.model.User;
import com.pointage.backend.repository.CongeRepository;
import com.pointage.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CongeService {

    private final CongeRepository congeRepository;
    private final UserRepository userRepository;

    public Conge demanderConge(CongeRequest request) {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        Conge conge = new Conge();
        conge.setUserId(user.getId());
        conge.setDateDebut(request.getDateDebut());
        conge.setDateFin(request.getDateFin());
        conge.setType(request.getType());
        conge.setMotif(request.getMotif());
        conge.setStatut("EN_ATTENTE");

        return congeRepository.save(conge);
    }

    public List<Conge> getMesConges() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return congeRepository.findByUserId(user.getId());
    }

    public List<Conge> getTousLesConges() {
        return congeRepository.findAll();
    }

    public Conge traiterConge(String id, String decision, String commentaire) {
        Conge conge = congeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Congé non trouvé"));
        conge.setStatut(decision); // "VALIDE" ou "REFUSE"
        conge.setCommentaireAdmin(commentaire);
        conge.setUpdatedAt(LocalDateTime.now());
        return congeRepository.save(conge);
    }
}