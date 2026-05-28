package com.avito.avito_app.service;

import com.avito.avito_app.model.Annonce;
import com.avito.avito_app.repository.AnnonceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnnonceService {

    private final AnnonceRepository repo;

    public AnnonceService(AnnonceRepository repo) {
        this.repo = repo;
    }

    // 📌 GET ALL
    public List<Annonce> getAll() {
        return repo.findAll();
    }

    // 📌 CREATE (mapping propre)
    public Annonce save(Annonce annonce) {

        Annonce a = new Annonce();

        a.setTitle(annonce.getTitle());
        a.setDescription(annonce.getDescription());
        a.setPrice(annonce.getPrice());
        a.setCategory(annonce.getCategory());
        a.setImage(annonce.getImage());

        // 🏙 nouveau champ
        a.setCity(annonce.getCity());

        // 👤 publisher (vient directement du frontend)
        a.setPublisherName(annonce.getPublisherName());

        return repo.save(a);
    }

    // 📌 FILTER CATEGORY
    public List<Annonce> filterByCategory(String category) {
        return repo.findByCategory(category);
    }

    // 📌 FILTER PRICE
    public List<Annonce> filterByPrice(double min, double max) {
        return repo.findByPriceBetween(min, max);
    }

    // 📌 DELETE
    public void delete(Long id) {
        repo.deleteById(id);
    }

    // 📌 UPDATE (mapping propre)
    public Annonce update(Long id, Annonce newAnnonce) {

        Annonce a = repo.findById(id).orElseThrow();

        a.setTitle(newAnnonce.getTitle());
        a.setDescription(newAnnonce.getDescription());
        a.setPrice(newAnnonce.getPrice());
        a.setCategory(newAnnonce.getCategory());

        // 🏙 city update
        a.setCity(newAnnonce.getCity());

        // 👤 publisher update
        a.setPublisherName(newAnnonce.getPublisherName());

        // image update (optionnel)
        if (newAnnonce.getImage() != null) {
            a.setImage(newAnnonce.getImage());
        }

        return repo.save(a);
    }
}