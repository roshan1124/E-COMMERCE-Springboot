package com.Practice.Ecom.Repository;

import com.Practice.Ecom.Entity.Role;
import com.Practice.Ecom.Enum.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepo extends JpaRepository<Role,Long> {
    Optional<Role> findByName(RoleName name);
}
