package com.pointage.backend.repository;

import com.pointage.backend.model.QRCode;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface QRCodeRepository extends MongoRepository<QRCode, String> {
    Optional<QRCode> findByCodeAndActifTrue(String code);
}