package com.javafest.userregistration.utils;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class PaymentResponse {

    private String type;
    private String message;

    private String paymentURL;

    private Integer statusCodeValue;
    private String statusCode;

    public PaymentResponse(String type, String message, String paymentURL, Integer statusCodeValue, String statusCode) {
        this.type = type;
        this.message = message;
        this.paymentURL = paymentURL;
        this.statusCodeValue = statusCodeValue;
        this.statusCode = statusCode;
    }

    public static PaymentResponse create(String type, String message, String url, Integer statusCodeValue, String statusCode) {
        return new PaymentResponse(type, message, url, statusCodeValue, statusCode);
    }

    @Override
    public String toString() {
        return "{" +
                "type= " + "\"" + type + "\"" +
                ", message= " + "\"" + message + "\"" +
                ", url= " + "\"" + paymentURL + "\"" +
                ", statuscodevalue= " + "\"" + statusCodeValue + "\"" +
                ", statuscode= " + "\"" + statusCode + "\"" +
                "}";
    }
}
