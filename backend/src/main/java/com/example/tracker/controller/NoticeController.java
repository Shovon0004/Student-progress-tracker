package com.example.tracker.controller;

import com.example.tracker.entity.Notice;
import com.example.tracker.service.NoticeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notices")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NoticeController {

    private final NoticeService noticeService;

    @PostMapping("/teacher/{teacherId}")
    public ResponseEntity<Notice> createNotice(@RequestBody Notice notice, @PathVariable Long teacherId) {
        return ResponseEntity.ok(noticeService.createNotice(notice, teacherId));
    }

    @PutMapping("/{noticeId}")
    public ResponseEntity<Notice> updateNotice(@PathVariable Long noticeId, @RequestBody Notice notice) {
        return ResponseEntity.ok(noticeService.updateNotice(noticeId, notice));
    }

    @DeleteMapping("/{noticeId}")
    public ResponseEntity<Void> deleteNotice(@PathVariable Long noticeId) {
        noticeService.deleteNotice(noticeId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Notice>> getNoticesByTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(noticeService.getNoticesByTeacher(teacherId));
    }

    @GetMapping("/section/{section}")
    public ResponseEntity<List<Notice>> getNoticesBySection(@PathVariable String section) {
        return ResponseEntity.ok(noticeService.getNoticesBySection(section));
    }

    @GetMapping
    public ResponseEntity<List<Notice>> getAllNotices() {
        return ResponseEntity.ok(noticeService.getAllNotices());
    }
}
