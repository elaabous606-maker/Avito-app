package com.avito.avito_app.repository;

import com.avito.avito_app.model.Annonce;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AnnonceRepository extends JpaRepository<Annonce, Long> {

    List<Annonce> findByCategory(String category);

    List<Annonce> findByPriceBetween(double min, double max);
}