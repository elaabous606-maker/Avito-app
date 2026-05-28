package com.avito.avito_app.controller;

import com.avito.avito_app.model.User;
import com.avito.avito_app.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserService service;

    public AuthController(UserService service) {
        this.service = service;
    }

    // REGISTER
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    // LOGIN
    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> data) {

        String email = data.get("email");
        String password = data.get("password");

        return service.login(email, password);
    }
}