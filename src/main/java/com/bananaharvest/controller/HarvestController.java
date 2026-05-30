package com.bananaharvest.controller;

import com.bananaharvest.dto.HarvestRequestDTO;
import com.bananaharvest.dto.HarvestResponseDTO;
import com.bananaharvest.service.HarvestService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/harvests")
@RequiredArgsConstructor
public class HarvestController {

    private final HarvestService harvestService;

    // SAVE HARVEST
    @PostMapping
    public ResponseEntity<HarvestResponseDTO>
    saveHarvest(

            @Valid
            @RequestBody
            HarvestRequestDTO request
    ) {

        return ResponseEntity.ok(
                harvestService.saveHarvest(request)
        );
    }

    // GET ALL HARVESTS
    @GetMapping
    public ResponseEntity<List<HarvestResponseDTO>>
    getAllHarvests() {

        return ResponseEntity.ok(
                harvestService.getAllHarvests()
        );
    }

    // GET HARVESTS WITH PAGINATION
    @GetMapping("/paginated")
    public ResponseEntity<Page<HarvestResponseDTO>>
    getHarvestsWithPagination(

            @RequestParam int page,

            @RequestParam int size
    ) {

        return ResponseEntity.ok(
                harvestService
                        .getHarvestsWithPagination(
                                page,
                                size
                        )
        );
    }

    // UPDATE HARVEST
    @PutMapping("/{id}")
    public ResponseEntity<HarvestResponseDTO>
    updateHarvest(

            @PathVariable Long id,

            @Valid
            @RequestBody
            HarvestRequestDTO request
    ) {

        return ResponseEntity.ok(
                harvestService.updateHarvest(
                        id,
                        request
                )
        );
    }

    // DELETE HARVEST
    @DeleteMapping("/{id}")
    public ResponseEntity<String>
    deleteHarvest(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                harvestService.deleteHarvest(id)
        );
    }

    // SEARCH BY TRADER NAME
    @GetMapping("/trader")
    public ResponseEntity<List<HarvestResponseDTO>>
    searchByTraderName(

            @RequestParam String traderName
    ) {

        return ResponseEntity.ok(
                harvestService.searchByTraderName(
                        traderName
                )
        );
    }

    // SEARCH BY VEHICLE NUMBER
    @GetMapping("/vehicle")
    public ResponseEntity<List<HarvestResponseDTO>>
    searchByVehicleNumber(

            @RequestParam String vehicleNumber
    ) {

        return ResponseEntity.ok(
                harvestService.searchByVehicleNumber(
                        vehicleNumber
                )
        );
    }

    // SEARCH BY DATE RANGE
    @GetMapping("/date")
    public ResponseEntity<List<HarvestResponseDTO>>
    searchByDateRange(

            @RequestParam LocalDate fromDate,

            @RequestParam LocalDate toDate
    ) {

        return ResponseEntity.ok(
                harvestService.searchByDateRange(
                        fromDate,
                        toDate
                )
        );
    }
}
