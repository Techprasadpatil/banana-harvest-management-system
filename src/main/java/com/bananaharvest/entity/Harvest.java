package com.bananaharvest.harvest.entity;

import jakarta.persistence.*;

import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "harvests")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Harvest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate date;

    // TRADER NAME
    private String traderName;

    // TOTAL TREES
    private Integer trees;

    // VEHICLE WEIGHTS
    private Double emptyVehicleWeight;

    private Double loadedVehicleWeight;

    // AUTO CALCULATED
    private Double actualWeight;

    // RAAS
    private Double ras;

    // RATE
    private Double rate;

    // VEHICLE NUMBER
    private String vehicleNumber;
}