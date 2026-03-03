package com.Practice.Ecom.Service.Imp;

import com.Practice.Ecom.Entity.Role;
import com.Practice.Ecom.Entity.User;
import com.Practice.Ecom.Enum.RoleName;
import com.Practice.Ecom.Repository.RoleRepo;
import com.Practice.Ecom.Repository.UserRepo;
import com.Practice.Ecom.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImp implements UserService {

    private final UserRepo userRepo;

    @Autowired
    private RoleRepo roleRepo;

    public UserServiceImp(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    @Override
    public User registerUser(User user) {
        Optional<User> existingUser = userRepo.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            throw new RuntimeException("Email already registered");
        }
        return userRepo.save(user);
    }

    @Override
    public User getUserById(Long userId) {
        return userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    public User getUserByEmail(String email) {
        return userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email"));
    }

    @Override
    public List<User> findAllUsers() {
        return userRepo.findAll();
    }

    @Override
    public User updateUserRole(Long userId, String roleName) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        // Convert String to RoleName enum
        RoleName enumRoleName = RoleName.valueOf(roleName);

        Role role = roleRepo.findByName(enumRoleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));

        user.getRoles().clear();
        user.addRole(role);

        return userRepo.save(user);
    }

    @Override
    public void deleteUser(Long userId) {
        if (!userRepo.existsById(userId)) {
            throw new RuntimeException("User not found with id: " + userId);
        }
        userRepo.deleteById(userId);
    }
}