package com.api.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class GetPasswordResponse {
    private Long id;
    private Long user_id;
    private String site;
    private String password;
}
