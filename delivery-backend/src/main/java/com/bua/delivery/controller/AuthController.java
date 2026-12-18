package com.bua.delivery.controller;

import com.bua.delivery.model.CurrentUser;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/auth")
public class AuthController {

    @GetMapping("/me")
    public CurrentUser me(Authentication authentication){
        CurrentUser currentUser=new CurrentUser();
        currentUser.setUsername(authentication.getName());
        currentUser.setRole(authentication.getAuthorities().iterator().next().getAuthority());
        return currentUser;
    }

}
