package com.bananaharvest.controller;

import com.bananaharvest.dto.LoginRequestDTO;
import com.bananaharvest.dto.LoginResponseDTO;
import com.bananaharvest.dto.RegisterRequestDTO;
import com.bananaharvest.dto.UserResponseDTO;
import com.bananaharvest.service.UserService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // REGISTER API
    @PostMapping("/register")
    public UserResponseDTO registerUser(
            @Valid @RequestBody RegisterRequestDTO request) {

        return userService.registerUser(request);
    }

    // LOGIN API
    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(

            @Valid
            @RequestBody
            LoginRequestDTO request
    ) {

        return ResponseEntity.ok(
                userService.login(request)
        );
    }

    // PROTECTED API
    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {

        return ResponseEntity.ok(
                userService.getAllUsers()
        );
    }
}