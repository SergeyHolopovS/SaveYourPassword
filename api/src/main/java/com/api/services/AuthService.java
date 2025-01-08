package com.api.services;

import com.api.dtos.LoginRequest;
import com.api.dtos.RegisterRequest;
import com.api.entities.User;
import com.api.utils.JwtUtils;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class AuthService {
    private AuthenticationManager authenticationManager;
    private UserService userService;
    private JwtUtils jwtUtils;
    public ResponseEntity<?> login(LoginRequest request) {
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                    request.getUsername(),
                    request.getPassword()
            ));
        } catch (AuthenticationException ex) {
            return new ResponseEntity<>("Bad login or password", HttpStatus.UNAUTHORIZED);
        }
        UserDetails userDetails = userService.loadUserByUsername(request.getUsername());
        return new ResponseEntity<>(jwtUtils.generateToken(userDetails), HttpStatus.OK);
    }
    public ResponseEntity<?> register(RegisterRequest request){
        if(userService.haveUserWithUsername(request.getUsername())) return new ResponseEntity<>("User already exists", HttpStatus.BAD_REQUEST);
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        userService.createUser(user);
        return new ResponseEntity<>("New user created", HttpStatus.OK);
    }
}
