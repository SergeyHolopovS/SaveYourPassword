package com.api.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class CreatePasswordRequest {
    private String site;
    private String password;
}
