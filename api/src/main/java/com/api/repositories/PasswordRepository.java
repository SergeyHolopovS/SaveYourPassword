package com.api.repositories;

import com.api.entities.Password;
import com.api.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PasswordRepository extends JpaRepository<Password, Long> {
    @Override
    Optional<Password> findById(Long aLong);
    List<Password> findAllByUser(User user);
}
