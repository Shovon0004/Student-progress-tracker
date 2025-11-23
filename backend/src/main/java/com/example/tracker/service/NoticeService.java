package com.example.tracker.service;

import com.example.tracker.entity.Notice;
import com.example.tracker.entity.User;
import com.example.tracker.repository.NoticeRepository;
import com.example.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NoticeService {

    private final NoticeRepository noticeRepository;
    private final UserRepository userRepository;
    private final com.example.tracker.repository.StudentProfileRepository studentProfileRepository;
    private final NotificationService notificationService;

    public Notice createNotice(Notice notice, Long teacherId) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        notice.setTeacher(teacher);
        notice.setCreatedAt(LocalDateTime.now());
        Notice savedNotice = noticeRepository.save(notice);

        // Send notifications
        notifyStudents(savedNotice);

        return savedNotice;
    }

    private void notifyStudents(Notice notice) {
        String target = notice.getTargetSections();
        List<com.example.tracker.entity.StudentProfile> students;

        if ("ALL".equalsIgnoreCase(target)) {
            students = studentProfileRepository.findAll();
        } else {
            // Split by comma
            String[] sections = target.split(",");
            java.util.Set<com.example.tracker.entity.StudentProfile> studentSet = new java.util.HashSet<>();

            for (String section : sections) {
                section = section.trim();
                if (section.contains("-")) {
                    // Specific section e.g. "10-A"
                    // We can use the existing findBySections but it takes a list.
                    // Or we can just fetch all and filter, or improve repository.
                    // Let's use the findBySections for exact matches
                    studentSet.addAll(
                            studentProfileRepository.findBySections(java.util.Collections.singletonList(section)));
                } else {
                    // Class name e.g. "10"
                    studentSet.addAll(studentProfileRepository.findByClassName(section));
                }
            }
            students = new java.util.ArrayList<>(studentSet);
        }

        for (com.example.tracker.entity.StudentProfile student : students) {
            notificationService.createNotification(student.getUser().getId(),
                    "New Notice: " + notice.getTitle());
        }
    }

    public Notice updateNotice(Long noticeId, Notice updatedNotice) {
        Notice notice = noticeRepository.findById(noticeId)
                .orElseThrow(() -> new RuntimeException("Notice not found"));
        notice.setTitle(updatedNotice.getTitle());
        notice.setContent(updatedNotice.getContent());
        notice.setTargetSections(updatedNotice.getTargetSections());
        notice.setUpdatedAt(LocalDateTime.now());
        return noticeRepository.save(notice);
    }

    public void deleteNotice(Long noticeId) {
        noticeRepository.deleteById(noticeId);
    }

    public List<Notice> getNoticesByTeacher(Long teacherId) {
        return noticeRepository.findByTeacherId(teacherId);
    }

    public List<Notice> getNoticesBySection(String sectionStr) {
        String className = sectionStr;
        // If sectionStr is like "10-A", className is "10"
        if (sectionStr.contains("-")) {
            className = sectionStr.split("-")[0];
        }
        return noticeRepository.findBySectionAndClass(sectionStr, className);
    }

    public List<Notice> getAllNotices() {
        return noticeRepository.findAll();
    }
}
