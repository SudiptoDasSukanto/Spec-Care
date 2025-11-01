package com.javafest.userregistration.dto;

import lombok.Data;

@Data
public class BlogDTO {
    private String title;
    private String description;
    private String coverPictureUrl;
    private String types;
    private Long id;

    private Boolean publish;
    private Long createrId;
    private String appuser_name;
    private String appuser_photo;
}
