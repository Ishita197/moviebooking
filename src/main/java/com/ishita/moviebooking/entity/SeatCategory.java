
package com.ishita.moviebooking.entity;

import java.math.BigDecimal;

public enum SeatCategory {

    NORMAL(120),
    EXECUTIVE(160),
    PREMIUM(200),
    RECLINER(280),
    PREMIUM_XL(350);

    private final BigDecimal price;

    SeatCategory(double price) {
        this.price = BigDecimal.valueOf(price);
    }

    public BigDecimal getPrice() {
        return price;
    }

    public static SeatCategory fromRow(char row) {

        if (row >= 'A' && row <= 'B') {
            return NORMAL;
        } else if (row >= 'C' && row <= 'D') {
            return EXECUTIVE;
        } else if (row >= 'E' && row <= 'F') {
            return PREMIUM;
        } else if (row >= 'G' && row <= 'H') {
            return RECLINER;
        } else if (row >= 'I' && row <= 'J') {
            return PREMIUM_XL;
        }

        throw new IllegalArgumentException(
                "Invalid seat row: " + row
        );
    }
}

