package com.pointage.backend.dto;

import lombok.Data;

@Data
public class PointageRequest {
    private String qrCode;
    private double latitude;
    private double longitude;
}