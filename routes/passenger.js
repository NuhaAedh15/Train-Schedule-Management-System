const express = require('express');
const router = express.Router();
const Train = require('../models/train');
const Booking = require('../models/booking');
const { requireRole } = require('./Middleware');

// Passenger dashboard
router.get('/', requireRole('Passenger'), async (req, res) => {
    try {
        const trains = await Train.find({});

        const bookings = await Booking.find({
            user: req.session.user.id
        }).sort({ createdAt: -1 });

        res.render('passenger', {
            trains,
            bookings,
            success: req.query.success === 'true'
        });
    } catch (err) {
        console.error('Error loading dashboard:', err.message);
        res.status(500).send('Internal Server Error');
    }
});

// Book a ticket
router.post('/book', requireRole('Passenger'), async (req, res) => {
    try {
        const { train_no, date, time, seats } = req.body;
        const seatCount = Number(seats);

        if (!train_no || !date || !time ||
            !Number.isInteger(seatCount) ||
            seatCount < 1 || seatCount > 10) {
            return res.status(400).send('Invalid booking details');
        }

        const journeyDate = new Date(`${date}T${time}:00+03:00`);

        if (isNaN(journeyDate.getTime()) ||
            journeyDate <= new Date()) {
            return res.status(400).send(
                'Please select a future date and time'
            );
        }

        const train = await Train.findOne({ train_no });

        if (!train) {
            return res.status(404).send('Train not found');
        }

        if (train.status === 'Cancelled') {
            return res.status(400).send('This train is cancelled');
        }

        if (time !== train.departure) {
            return res.status(400).send(
                'Please select the scheduled departure time'
            );
        }

        const price = seatCount * 130;

        await Booking.create({
            user: req.session.user.id,
            train_no: train.train_no,
            origin: train.origin,
            destination: train.destination,
            date,
            time,
            seats: seatCount,
            price,
            status: 'Confirmed'
        });

        res.redirect('/passenger?success=true');

    } catch (err) {
        console.error('Booking error:', err.message);
        res.status(500).send('Failed to book ticket');
    }
});
// Cancel a booking
router.post('/cancel/:id', requireRole('Passenger'), async (req, res) => {
    try {
        const booking = await Booking.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.session.user.id,
                status: 'Confirmed'
            },
            {
                $set: { status: 'Cancelled' }
            },
            { new: true }
        );

        if (!booking) {
            return res.status(404).send(
                'Booking not found or already cancelled'
            );
        }

        res.redirect('/passenger');

    } catch (err) {
        console.error('Cancellation error:', err.message);
        res.status(500).send('Failed to cancel booking');
    }
});
module.exports = router;