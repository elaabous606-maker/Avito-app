package com.avito.avito_app.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/")
    public String home() {
        return "Backend Spring Boot OK";
    }

    @GetMapping("/api/test")
    public String test() {
        return "API works successfully";
    }
}