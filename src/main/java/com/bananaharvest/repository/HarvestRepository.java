package com.bananaharvest.repository;

import com.bananaharvest.harvest.entity.Harvest;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface HarvestRepository
        extends JpaRepository<Harvest, Long> {

    // SEARCH BY TRADER NAME
    List<Harvest> findByTraderName(
            String traderName
    );

    // SEARCH BY VEHICLE NUMBER
    List<Harvest> findByVehicleNumber(
            String vehicleNumber
    );

    // SEARCH BY DATE RANGE
    List<Harvest> findByDateBetween(
            LocalDate fromDate,
            LocalDate toDate
    );
}