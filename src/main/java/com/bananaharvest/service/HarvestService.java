package com.bananaharvest.service;

import com.bananaharvest.dto.HarvestRequestDTO;
import com.bananaharvest.dto.HarvestResponseDTO;
import com.bananaharvest.harvest.entity.Harvest;
import com.bananaharvest.repository.HarvestRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HarvestService {

    private final HarvestRepository harvestRepository;

    // SAVE HARVEST
    public HarvestResponseDTO saveHarvest(
            HarvestRequestDTO request
    ) {

        double actualWeight =
                request.getLoadedVehicleWeight()
                        - request.getEmptyVehicleWeight();

        double ras =
                actualWeight / request.getTrees();

        Harvest harvest = Harvest.builder()

                .date(LocalDate.now())

                // TRADER NAME
                .traderName(
                        request.getTraderName()
                )

                // TREES
                .trees(request.getTrees())

                // VEHICLE WEIGHTS
                .emptyVehicleWeight(
                        request.getEmptyVehicleWeight()
                )

                .loadedVehicleWeight(
                        request.getLoadedVehicleWeight()
                )

                // AUTO CALCULATED
                .actualWeight(actualWeight)

                // RAAS
                .ras(ras)

                // RATE
                .rate(request.getRate())

                // VEHICLE NUMBER
                .vehicleNumber(
                        request.getVehicleNumber()
                )

                .build();

        Harvest savedHarvest =
                harvestRepository.save(harvest);

        return mapToResponse(savedHarvest);
    }

    // GET ALL HARVESTS
    public List<HarvestResponseDTO> getAllHarvests() {

        return harvestRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // GET HARVESTS WITH PAGINATION
    public Page<HarvestResponseDTO>
    getHarvestsWithPagination(

            int page,
            int size
    ) {

        Pageable pageable =
                PageRequest.of(page, size);

        return harvestRepository
                .findAll(pageable)
                .map(this::mapToResponse);
    }

    // UPDATE HARVEST
    public HarvestResponseDTO updateHarvest(
            Long id,
            HarvestRequestDTO request
    ) {

        Harvest harvest =
                harvestRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Harvest not found"
                                ));

        double actualWeight =
                request.getLoadedVehicleWeight()
                        - request.getEmptyVehicleWeight();

        double ras =
                actualWeight / request.getTrees();

        // TRADER NAME
        harvest.setTraderName(
                request.getTraderName()
        );

        // TREES
        harvest.setTrees(
                request.getTrees()
        );

        // VEHICLE WEIGHTS
        harvest.setEmptyVehicleWeight(
                request.getEmptyVehicleWeight()
        );

        harvest.setLoadedVehicleWeight(
                request.getLoadedVehicleWeight()
        );

        // AUTO CALCULATED
        harvest.setActualWeight(
                actualWeight
        );

        // RAAS
        harvest.setRas(
                ras
        );

        // RATE
        harvest.setRate(
                request.getRate()
        );

        // VEHICLE NUMBER
        harvest.setVehicleNumber(
                request.getVehicleNumber()
        );

        Harvest updatedHarvest =
                harvestRepository.save(harvest);

        return mapToResponse(updatedHarvest);
    }

    // DELETE HARVEST
    public String deleteHarvest(Long id) {

        Harvest harvest =
                harvestRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Harvest not found"
                                ));

        harvestRepository.delete(harvest);

        return "Harvest deleted successfully";
    }

    // SEARCH BY TRADER NAME
    public List<HarvestResponseDTO>
    searchByTraderName(
            String traderName
    ) {

        return harvestRepository
                .findByTraderName(traderName)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // SEARCH BY VEHICLE NUMBER
    public List<HarvestResponseDTO>
    searchByVehicleNumber(
            String vehicleNumber
    ) {

        return harvestRepository
                .findByVehicleNumber(vehicleNumber)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // SEARCH BY DATE RANGE
    public List<HarvestResponseDTO>
    searchByDateRange(

            LocalDate fromDate,
            LocalDate toDate
    ) {

        return harvestRepository
                .findByDateBetween(
                        fromDate,
                        toDate
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // COMMON DTO MAPPER
    private HarvestResponseDTO
    mapToResponse(Harvest harvest) {

        return HarvestResponseDTO.builder()

                .id(harvest.getId())

                .date(harvest.getDate())

                // TRADER NAME
                .traderName(
                        harvest.getTraderName()
                )

                // TREES
                .trees(harvest.getTrees())

                // VEHICLE WEIGHTS
                .emptyVehicleWeight(
                        harvest.getEmptyVehicleWeight()
                )

                .loadedVehicleWeight(
                        harvest.getLoadedVehicleWeight()
                )

                // AUTO CALCULATED
                .actualWeight(
                        harvest.getActualWeight()
                )

                // RAAS
                .ras(harvest.getRas())

                // RATE
                .rate(harvest.getRate())

                // VEHICLE NUMBER
                .vehicleNumber(
                        harvest.getVehicleNumber()
                )

                .build();
    }
}