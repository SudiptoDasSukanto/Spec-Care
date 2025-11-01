package com.javafest.userregistration.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BlogUpdateDTO {
    private String title;
    private String description;
    private String coverPictureUrl;
    private String type;
}
