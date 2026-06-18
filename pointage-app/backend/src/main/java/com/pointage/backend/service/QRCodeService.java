package com.pointage.backend.service;

import com.google.zxing.*;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.pointage.backend.model.QRCode;
import com.pointage.backend.repository.QRCodeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class QRCodeService {

    private final QRCodeRepository qrCodeRepository;

    public byte[] genererQRCode() throws Exception {
        // Désactiver l'ancien QR code actif
        qrCodeRepository.findAll().forEach(qr -> {
            if (qr.isActif()) {
                qr.setActif(false);
                qrCodeRepository.save(qr);
            }
        });

        // Créer un nouveau code unique
        String code = UUID.randomUUID().toString();

        QRCode qrCode = new QRCode();
        qrCode.setCode(code);
        qrCode.setActif(true);
        qrCode.setDateExpiration(LocalDateTime.now().plusHours(8));
        qrCodeRepository.save(qrCode);

        // Générer l'image QR
        QRCodeWriter writer = new QRCodeWriter();
        BitMatrix matrix = writer.encode(code, BarcodeFormat.QR_CODE, 300, 300);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        MatrixToImageWriter.writeToStream(matrix, "PNG", out);
        return out.toByteArray();
    }

    public boolean validerCode(String code) {
        return qrCodeRepository.findByCodeAndActifTrue(code)
                .map(qr -> qr.getDateExpiration().isAfter(LocalDateTime.now()))
                .orElse(false);
    }
}