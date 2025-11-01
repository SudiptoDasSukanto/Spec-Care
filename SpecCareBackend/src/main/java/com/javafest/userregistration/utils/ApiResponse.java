package com.javafest.userregistration.utils;

import lombok.NoArgsConstructor;

@NoArgsConstructor
public class ApiResponse {
    private String type;
    private String message;
    private Integer statusCodeValue;
    private String statusCode;

    private ApiResponse(String type, String message,Integer statusCodeValue, String statusCode) {
        this.type = type;
        this.message = message;
        this.statusCodeValue = statusCodeValue;
        this.statusCode = statusCode;
    }

    public static ApiResponse create(String type, String message, Integer statusCodeValue, String statusCode) {
        return new ApiResponse(type, message, statusCodeValue, statusCode);
    }

    public boolean empty() {
        return type == null && message == null;
    }

    public String getType() {
        return type;
    }

    public String getMessage() {
        return message;
    }

    public Integer getStatusCodeValue(){
        return  statusCodeValue;
    }
    public  String getStatusCode(){
        return statusCode;
    }


    public boolean haveError() {
        return type.equals("error");
    }

    @Override
    public String toString() {
        return "{" +
                "type= " + "\"" + type + "\"" +
                ", message= " + "\"" + message + "\"" +
                ", statuscodevalue= " + "\"" + statusCodeValue + "\"" +
                ", statuscode= " + "\"" + statusCode + "\"" +
                "}";
    }
}
