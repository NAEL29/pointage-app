package com.pointage.backend.controller;

import com.pointage.backend.dto.CongeRequest;
import com.pointage.backend.model.Conge;
import com.pointage.backend.service.CongeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/conge")
@RequiredArgsConstructor
public class CongeController {

    private final CongeService congeService;

    @PostMapping
    public ResponseEntity<Conge> demander(@RequestBody CongeRequest request) {
        return ResponseEntity.ok(congeService.demanderConge(request));
    }

    @GetMapping("/mes-conges")
    public ResponseEntity<List<Conge>> mesConges() {
        return ResponseEntity.ok(congeService.getMesConges());
    }

    @GetMapping("/admin/tous")
    public ResponseEntity<List<Conge>> tous() {
        return ResponseEntity.ok(congeService.getTousLesConges());
    }

    @PutMapping("/admin/{id}/traiter")
    public ResponseEntity<Conge> traiter(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(congeService.traiterConge(
                id,
                body.get("statut"),
                body.get("commentaire")
        ));
    }
}