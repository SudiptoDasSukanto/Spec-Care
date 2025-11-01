package com.javafest.userregistration.utils;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CommentResponse {
    private Long id;
    private Long blogId;
    private Long commenterId;
    private String commenterName;
    private String commenterDp;
    private String comment;
    private ApiResponse apiResponse;
}
