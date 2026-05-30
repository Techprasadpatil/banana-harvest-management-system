package com.bananaharvest.mapper;

import com.bananaharvest.dto.UserResponseDTO;
import com.bananaharvest.entity.User;

public class UserMapper {

    public static UserResponseDTO mapToUserResponse(User user) {

        return UserResponseDTO.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .username(user.getUsername())
                .role(user.getRole())
                .build();
    }
}
