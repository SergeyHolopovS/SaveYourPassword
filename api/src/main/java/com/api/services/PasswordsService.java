package com.api.services;

import com.api.dtos.CreatePasswordRequest;
import com.api.dtos.GetPasswordResponse;
import com.api.entities.Password;
import com.api.repositories.PasswordRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.Optional;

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
                        el.getSite(),
                        el.getPassword()
                )),
                HttpStatus.OK
        );
    }
    public ResponseEntity<?> createPassword(CreatePasswordRequest request) {
        Password password = new Password();
        password.setPassword(request.getPassword());
        password.setSite(request.getSite());
        password.setUser(userService.getUser());
        passwordRepository.save(password);
        return new ResponseEntity<>(HttpStatus.OK);
    }
    public ResponseEntity<?> deletePassword(Long id) {
        Optional<Password> passwordOptional = passwordRepository.findById(id);
        if(passwordOptional.isEmpty()) return new ResponseEntity<>("Element does not exists", HttpStatus.BAD_REQUEST);
        Password password = passwordOptional.get();
        if(!Objects.equals(userService.getUser().getId(), password.getUser().getId())) return new ResponseEntity<>("This element is not yours", HttpStatus.BAD_REQUEST);
        passwordRepository.delete(password);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
