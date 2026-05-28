package com.avito.avito_app.controller;

import com.avito.avito_app.model.Annonce;
import com.avito.avito_app.service.AnnonceService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/annonces")
@CrossOrigin(origins = "http://localhost:5173")
public class AnnonceController {

    private final AnnonceService service;

    public AnnonceController(AnnonceService service) {
        this.service = service;
    }

    @GetMapping
    public List<Annonce> getAll() {
        return service.getAll();
    }

    @GetMapping("/category/{category}")
    public List<Annonce> filterCategory(@PathVariable String category) {
        return service.filterByCategory(category);
    }

    @GetMapping("/price")
    public List<Annonce> filterPrice(
            @RequestParam double min,
            @RequestParam double max
    ) {
        return service.filterByPrice(min, max);
    }

    @PostMapping
    public Annonce createAnnonce(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam double price,
            @RequestParam String category,
            @RequestParam MultipartFile image
    ) throws Exception {

        String folder = "uploads/";
        Files.createDirectories(Paths.get(folder));

        String filename = UUID.randomUUID() + "_" + image.getOriginalFilename();
        Path path = Paths.get(folder + filename);

        Files.write(path, image.getBytes());

        Annonce annonce = new Annonce();
        annonce.setTitle(title);
        annonce.setDescription(description);
        annonce.setPrice(price);
        annonce.setCategory(category);
        annonce.setImage(filename);

        return service.save(annonce);
    }

    @DeleteMapping("/{id}")
    public void deleteAnnonce(@PathVariable Long id) {
        service.delete(id);
    }

    @PutMapping("/{id}")
    public Annonce updateAnnonce(
            @PathVariable Long id,
            @RequestBody Annonce newAnnonce
    ) {
        return service.update(id, newAnnonce);
    }
}