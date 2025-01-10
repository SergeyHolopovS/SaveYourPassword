package com.api.controllers;

import com.api.dtos.CreatePasswordRequest;
import com.api.services.PasswordsService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/passwords")
@AllArgsConstructor
public class PasswordsController {
    private PasswordsService passwordsService;
    @GetMapping("/getAll")
    public ResponseEntity<?> getPasswords() {
        return passwordsService.getPasswordsByUser();
    }
    @PostMapping("/create")
    public ResponseEntity<?> create(@RequestBody CreatePasswordRequest request) {
        return passwordsService.createPassword(request);
    }
    @DeleteMapping("/delete")
    public ResponseEntity<?> delete(@RequestParam("id") Long id) {
        return passwordsService.deletePassword(id);
    }
}
