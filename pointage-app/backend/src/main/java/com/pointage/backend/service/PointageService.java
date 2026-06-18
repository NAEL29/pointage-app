package com.pointage.backend.service;

import com.pointage.backend.dto.PointageRequest;
import com.pointage.backend.model.Pointage;
import com.pointage.backend.model.User;
import com.pointage.backend.repository.PointageRepository;
import com.pointage.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PointageService {

    private final PointageRepository pointageRepository;
    private final UserRepository userRepository;
    private final QRCodeService qrCodeService;

    // Coordonnées du bureau (à adapter)
    private static final double BUREAU_LAT = 33.5731;
    private static final double BUREAU_LNG = -7.5898;
    private static final double RAYON_METRES = 20000000.0;

    public Pointage pointer(PointageRequest request) {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        boolean zoneValide = verifierZone(request.getLatitude(), request.getLongitude());
        boolean qrValide = qrCodeService.validerCode(request.getQrCode());

        // Chercher un pointage d'entrée sans sortie aujourd'hui
        var pointageOuvert = pointageRepository
                .findByUserIdAndDateAndHeureSortieIsNull(user.getId(), LocalDate.now());

        Pointage pointage;

        if (pointageOuvert.isPresent()) {
            // Enregistrer la sortie
            pointage = pointageOuvert.get();
            pointage.setHeureSortie(LocalDateTime.now());
        } else {
            // Enregistrer l'entrée
            pointage = new Pointage();
            pointage.setUserId(user.getId());
            pointage.setDate(LocalDate.now());
            pointage.setHeureEntree(LocalDateTime.now());
            pointage.setLatitude(request.getLatitude());
            pointage.setLongitude(request.getLongitude());
            pointage.setZoneValide(zoneValide);
            pointage.setQrValide(qrValide);

            // Détection retard (après 09h00)
            boolean retard = LocalDateTime.now().getHour() >= 9;
            pointage.setStatut(retard ? "RETARD" : "PRESENT");
        }

        if (!zoneValide) throw new RuntimeException("Vous n'êtes pas dans la zone autorisée");
        if (!qrValide) throw new RuntimeException("QR code invalide ou expiré");

        return pointageRepository.save(pointage);
    }

    public List<Pointage> getHistorique() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return pointageRepository.findByUserId(user.getId());
    }

    public List<Pointage> getTousLesPointages() {
        return pointageRepository.findAll();
    }

    private boolean verifierZone(double lat, double lng) {
        final int R = 6371000;
        double dLat = Math.toRadians(lat - BUREAU_LAT);
        double dLng = Math.toRadians(lng - BUREAU_LNG);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(BUREAU_LAT))
                * Math.cos(Math.toRadians(lat))
                * Math.sin(dLng / 2) * Math.sin(dLng / 2);
        double distance = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return distance <= RAYON_METRES;
    }
}