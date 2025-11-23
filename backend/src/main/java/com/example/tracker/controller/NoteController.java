package com.example.tracker.controller;

import com.example.tracker.entity.Note;
import com.example.tracker.service.FileStorageService;
import com.example.tracker.service.NoteService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NoteController {

    private final NoteService noteService;
    private final FileStorageService fileStorageService;

    @PostMapping("/student/{studentId}")
    public ResponseEntity<Note> uploadNote(
            @PathVariable Long studentId,
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("isPublic") boolean isPublic,
            @RequestParam(value = "sharedWithSections", required = false, defaultValue = "ALL") String sharedWithSections) {

        return ResponseEntity
                .ok(noteService.uploadNote(file, title, description, studentId, isPublic, sharedWithSections));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Note>> getMyNotes(@PathVariable Long studentId) {
        return ResponseEntity.ok(noteService.getNotesByStudent(studentId));
    }

    @GetMapping("/shared/{section}")
    public ResponseEntity<List<Note>> getSharedNotes(@PathVariable String section) {
        return ResponseEntity.ok(noteService.getSharedNotes(section));
    }

    @GetMapping("/download/{fileName:.+}")
    public ResponseEntity<Resource> downloadFile(@PathVariable String fileName, HttpServletRequest request) {
        Resource resource = fileStorageService.loadFileAsResource(fileName);

        String contentType = null;
        try {
            contentType = request.getServletContext().getMimeType(resource.getFile().getAbsolutePath());
        } catch (IOException ex) {
            // Fallback
        }

        if (contentType == null) {
            contentType = "application/octet-stream";
        }

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
    }
}
