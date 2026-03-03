package com.Practice.Ecom.Config;

import com.Practice.Ecom.Entity.Role;
import com.Practice.Ecom.Entity.User;
import com.Practice.Ecom.Enum.RoleName;
import com.Practice.Ecom.Repository.RoleRepo;
import com.Practice.Ecom.Repository.UserRepo;
import jakarta.annotation.PostConstruct;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class DataInitializer {

    private final RoleRepo roleRepo;
    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(RoleRepo roleRepo,
                           UserRepo userRepo,
                           PasswordEncoder passwordEncoder) {
        this.roleRepo = roleRepo;
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @PostConstruct
    public void initRolesAndUsers() {

        // ✅ Create Roles
        for (RoleName roleName : RoleName.values()) {
            roleRepo.findByName(roleName)
                    .orElseGet(() -> roleRepo.save(new Role(roleName)));
        }

        Role adminRole = roleRepo.findByName(RoleName.ROLE_PLATFORM_ADMIN)
                .orElseThrow(() -> new RuntimeException("Admin role not found"));

        Role buyerRole = roleRepo.findByName(RoleName.ROLE_BUYER)
                .orElseThrow(() -> new RuntimeException("Buyer role not found"));

        // ✅ Create Admin User
        if (userRepo.findByEmail("admin@gmail.com").isEmpty()) {
            User admin = new User();
            admin.setName("Platform Admin");  // ✅ FIXED
            admin.setEmail("admin@gmail.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRoles(Set.of(adminRole));
            userRepo.save(admin);
        }

        // ✅ Create Buyer User
        if (userRepo.findByEmail("user@gmail.com").isEmpty()) {
            User user = new User();
            user.setName("Default Buyer");   // ✅ FIXED
            user.setEmail("user@gmail.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRoles(Set.of(buyerRole));
            userRepo.save(user);
        }

        System.out.println("Default roles and users initialized.");
    }
}