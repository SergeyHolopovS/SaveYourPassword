package com.api.controllers;

import com.api.services.PasswordsService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/passwords")
@AllArgsConstructor
public class PasswordsController {
    private PasswordsService passwordsService;
    @GetMapping("/getAll")
    public ResponseEntity<?> getPasswords() {
        return passwordsService.getPasswordsByUser();
    }
}
