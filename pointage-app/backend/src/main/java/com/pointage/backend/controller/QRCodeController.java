package com.pointage.backend.controller;

import com.pointage.backend.service.QRCodeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/qrcode")
@RequiredArgsConstructor
public class QRCodeController {

    private final QRCodeService qrCodeService;

    @PostMapping("/generer")
    public ResponseEntity<byte[]> generer() throws Exception {
        byte[] image = qrCodeService.genererQRCode();
        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(image);
    }
}