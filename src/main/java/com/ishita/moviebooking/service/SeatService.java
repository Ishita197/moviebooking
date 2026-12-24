
package com.ishita.moviebooking.service;

import com.ishita.moviebooking.entity.Seat;
import com.ishita.moviebooking.entity.Show;
import com.ishita.moviebooking.repository.SeatRepository;
import com.ishita.moviebooking.repository.ShowRepository;

import org.springframework.stereotype.Service;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.List;
import java.util.HashSet;
import java.util.ArrayList;
import java.util.Set;

@Service
public class SeatService {

    private final SeatRepository seatRepository;
    private final ShowRepository showRepository;

    public SeatService(SeatRepository seatRepository,
                       ShowRepository showRepository) {
        this.seatRepository = seatRepository;
        this.showRepository = showRepository;
    }

    public List<Seat> getSeatsByShow(Long showId) {
        return seatRepository.findByShowId(showId);
    }

    public Seat addSeat(Seat seat) {
        try {
            return seatRepository.saveAndFlush(seat);
        } catch (DataIntegrityViolationException e) {
            throw new IllegalArgumentException(
                    "This seat number already exists for this show."
            );
        }
    }

    public Seat bookSeat(Long seatId) {
        Seat seat = seatRepository.findById(seatId)
                .orElseThrow(() -> new RuntimeException("Seat not found"));

        if (seat.isBooked()) {
            throw new IllegalStateException("Seat is already booked!");
        }

        seat.setBooked(true);
        return seatRepository.save(seat);
    }

    public List<Seat> generateSeats(Long showId) {

        Show show = showRepository.findById(showId)
                .orElseThrow(() -> new RuntimeException("Show not found"));

        List<Seat> existingSeats = seatRepository.findByShowId(showId);

        Set<String> existingSeatNumbers = new HashSet<>();

        for (Seat seat : existingSeats) {
            existingSeatNumbers.add(seat.getSeatNumber());
        }

        List<Seat> newSeats = new ArrayList<>();

        for (char row = 'A'; row <= 'J'; row++) {
            for (int number = 1; number <= 10; number++) {

                String seatNumber = row + String.valueOf(number);

                if (!existingSeatNumbers.contains(seatNumber)) {
                    Seat seat = new Seat();
                    seat.setSeatNumber(seatNumber);
                    seat.setBooked(false);
                    seat.setShow(show);

                    newSeats.add(seat);
                }
            }
        }

        seatRepository.saveAll(newSeats);

        return seatRepository.findByShowId(showId);
    }
}
