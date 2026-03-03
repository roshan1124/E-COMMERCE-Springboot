package com.Practice.Ecom.Service;

import com.Practice.Ecom.Entity.User;
import java.util.List;

public interface UserService {
    User registerUser(User user);

    User getUserById(Long userId);

    User getUserByEmail(String email);

    // Admin methods
    List<User> findAllUsers();

    User updateUserRole(Long userId, String roleName);

    void deleteUser(Long userId);
}