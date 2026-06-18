package com.pointage.backend.controller;

import com.pointage.backend.dto.PointageRequest;
import com.pointage.backend.model.Pointage;
import com.pointage.backend.service.PointageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pointage")
@RequiredArgsConstructor
public class PointageController {

    private final PointageService pointageService;

    @PostMapping
    public ResponseEntity<?> pointer(@RequestBody PointageRequest request) {
        try {
            return ResponseEntity.ok(pointageService.pointer(request));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/historique")
    public ResponseEntity<List<Pointage>> historique() {
        return ResponseEntity.ok(pointageService.getHistorique());
    }

    @GetMapping("/admin/tous")
    public ResponseEntity<List<Pointage>> tous() {
        return ResponseEntity.ok(pointageService.getTousLesPointages());
    }
}