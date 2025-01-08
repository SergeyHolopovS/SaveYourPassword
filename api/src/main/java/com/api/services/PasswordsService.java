package com.api.services;

import com.api.dtos.GetPasswordResponse;
import com.api.entities.Password;
import com.api.repositories.PasswordRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class PasswordsService {
    private PasswordRepository passwordRepository;
    private UserService userService;
    public ResponseEntity<?> getPasswordsByUser() {
        List<Password> passwordList = passwordRepository.findAllByUser(userService.getUser());
        return new ResponseEntity<>(
                passwordList.stream().map(el -> new GetPasswordResponse(
                        el.getId(),
                        el.getUser().getId(),
                        el.getSite(),
                        el.getPassword()
                )),
                HttpStatus.OK
        );
    }
}
