package com.example.tracker.service;

import com.example.tracker.entity.Note;
import com.example.tracker.entity.User;
import com.example.tracker.repository.NoteRepository;
import com.example.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public Note uploadNote(MultipartFile file, String title, String description, Long studentId, boolean isPublic,
            String sharedWithSections) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        String fileName = fileStorageService.storeFile(file);

        Note note = Note.builder()
                .title(title)
                .description(description)
                .fileName(fileName)
                .filePath(fileName) // Storing filename as path for now
                .contentType(file.getContentType())
                .uploadedBy(student)
                .isPublic(isPublic)
                .sharedWithSections(sharedWithSections)
                .createdAt(LocalDateTime.now())
                .build();

        return noteRepository.save(note);
    }

    public List<Note> getNotesByStudent(Long studentId) {
        return noteRepository.findByUploadedById(studentId);
    }

    public List<Note> getSharedNotes(String sectionStr) {
        String className = sectionStr;
        if (sectionStr.contains("-")) {
            className = sectionStr.split("-")[0];
        }
        return noteRepository.findSharedNotes(sectionStr, className);
    }
}
