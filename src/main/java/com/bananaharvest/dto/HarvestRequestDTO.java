package com.bananaharvest.dto;

import jakarta.validation.constraints.*;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HarvestRequestDTO {

    @NotBlank(message = "Trader name is required")
    private String traderName;

    @NotNull(message = "Trees is required")
    private Integer trees;

    @NotNull(message = "Empty vehicle weight is required")
    private Double emptyVehicleWeight;

    @NotNull(message = "Loaded vehicle weight is required")
    private Double loadedVehicleWeight;

    @NotNull(message = "Rate is required")
    private Double rate;

    @NotBlank(message = "Vehicle number is required")
    private String vehicleNumber;
}