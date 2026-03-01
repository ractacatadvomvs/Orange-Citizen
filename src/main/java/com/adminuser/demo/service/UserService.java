package com.adminuser.demo.service;

import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import com.adminuser.demo.dto.LoginRequest;
import com.adminuser.demo.dto.LoginResponse;
import com.adminuser.demo.dto.RegisterRequest;
import com.adminuser.demo.entity.User;
import com.adminuser.demo.repository.UserRepository;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository repo;

    public LoginResponse login(LoginRequest request) {

        var user = repo.findByUsernameAndPassword(
                request.getUsername(),
                request.getPassword());

        if (user == null) {
            return null;
        }

        return new LoginResponse(
                user.getUsername(),
                user.getRole());
    }

    public String register(RegisterRequest request) {

        if (repo.findByUsername(request.getUsername()) != null) {
            return "Username already exists";
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        user.setRole(request.getRole());

        repo.save(user);

        return "User registered successfully";
    }
}
