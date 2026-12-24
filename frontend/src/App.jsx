
import { useEffect, useState } from 'react'
import './App.css'

function getMovieStyle(title) {
  const styles = {
    '3 Idiots': { color: '#e5a13c', emoji: '🎓' },
    Dangal: { color: '#527b65', emoji: '🥊' },
    Interstellar: { color: '#344b76', emoji: '🚀' },
  }

  return styles[title] || { color: '#86518f', emoji: '🎬' }
}

function App() {
  const [movies, setMovies] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
const [search, setSearch] = useState('')
const [category, setCategory] = useState('All')
const [selectedMovie, setSelectedMovie] = useState(null)
const [shows, setShows] = useState([])
const [showLoading, setShowLoading] = useState(false)
const [showError, setShowError] = useState('')
const [seats, setSeats] = useState([])
const [seatLoading, setSeatLoading] = useState(false)
const [seatError, setSeatError] = useState('')
const [selectedSeat, setSelectedSeat] = useState(null)
const [bookingConfirmation, setBookingConfirmation] = useState(null)

useEffect(() => {
  fetch('http://localhost:8080/api/movies')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to load movies')
      }
      return response.json()
    })
    .then((data) => {
      setMovies(data)
      setError('')
    })
    .catch(() => {
      setError('Movies load nahi ho paayi. Backend check karo.')
    })
    .finally(() => {
      setLoading(false)
    })
}, [])
  
const filteredMovies = movies.filter((movie) => {
  const matchesSearch = movie.title
    .toLowerCase()
    .includes(search.toLowerCase())

  const matchesCategory =
    category === 'All' ||
    (category === 'Hindi' && movie.language === 'Hindi') ||
    (category === 'English' && movie.language === 'English')

  return matchesSearch && matchesCategory
})
 const fetchShows = (movie) => {
  setSelectedMovie(movie)
  setShows([])
  setShowError('')
  setShowLoading(true)

  fetch('http://localhost:8080/api/shows')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to load shows')
      }
      return response.json()
    })
    .then((data) => {
      const movieShows = data.filter(
        (show) => show.movie?.id === movie.id
      )
      setShows(movieShows)
    })
    .catch((error) => {
      console.error('Show API error:', error)
      setShowError('Show timings load nahi ho paayi.')
    })
    .finally(() => {
      setShowLoading(false)
    })
}
const fetchSeats = (showId) => {
  setSeats([])
  setSelectedSeat(null)
  setSeatError('')
  setSeatLoading(true)

  fetch(`http://localhost:8080/api/seats/show/${showId}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to load seats')
      }
      return response.json()
    })
    .then((data) => {
      setSeats(data)
    })
    .catch((error) => {
      console.error('Seat API error:', error)
      setSeatError('Seats load nahi ho paayi.')
    })
    .finally(() => {
      setSeatLoading(false)
    })
}

const bookSelectedSeat = async () => {
  if (!selectedSeat) {
    alert('Please select a seat first.')
    return
  }

  try {
    const response = await fetch(
      `http://localhost:8080/api/bookings/seat/${selectedSeat.id}`,
      {
        method: 'POST',
      }
    )

    if (!response.ok) {
      const message = await response.text()
      throw new Error(message || 'Booking failed')
    }

        const bookingData = await response.json()
    setBookingConfirmation(bookingData)

    alert(`Seat ${selectedSeat.seatNumber} booked successfully!`)
    await fetchSeats(selectedSeat.show.id)
    setSelectedSeat(null)
  } catch (error) {
    alert(error.message || 'Booking nahi ho paayi.')
  }
}
  const renderSeat = (seat) => (
  <button
    key={seat.id}
    disabled={seat.booked}
    onClick={() => setSelectedSeat(seat)}
    className={`seat ${
      seat.booked
        ? 'booked'
        : selectedSeat?.id === seat.id
          ? 'selected'
          : 'available'
    }`}
  >
    {seat.seatNumber}
  </button>
);
  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">▶</span>
          CineBook<span className="brand-dot">.</span>
        </a>

        <div className="location">
          <span>📍</span>
          <div>
            <small>Your location</small>
            <strong>Choose your city⌄</strong>
          </div>
        </div>

        <div className="search-box">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && <button onClick={() => setSearch('')}>×</button>}
        </div>

        <button className="sign-in" onClick={() => alert('Login feature coming soon!')}>
          Sign in
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">YOUR NEXT MOVIE NIGHT STARTS HERE</span>
            <h1>Big stories.<br /> <span>Big screen.</span></h1>
            <p>Discover movies, explore shows, and make every movie night memorable.</p>
            <button className="hero-button" onClick={() => document.getElementById('movies')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore movies <span>→</span>
            </button>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="ticket-art">
              <span className="ticket-symbol">▶</span>
              <span className="ticket-label">ADMIT ONE</span>
              <span className="ticket-line"></span>
              <span className="ticket-bottom">YOUR MOVIE AWAITS</span>
            </div>
            <span className="floating-star star-one">✦</span>
            <span className="floating-star star-two">✧</span>
          </div>
          <div className="hero-index"><span>01</span> / MOVIE MAGIC</div>
        </section>

        <section className="movies-section" id="movies">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR NEXT FAVOURITE</span>
              <h2>Movies for <span>every mood.</span></h2>
            </div>
            <span className="movie-count">{filteredMovies.length} movies</span>
          </div>

          <div className="filters">
           {['All', 'Hindi', 'English'].map((item) => (
              <button
                key={item}
                className={`filter ${category === item ? 'active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                <button className="poster" style={{ '--poster-color': movie.color }} onClick={() => setSelectedMovie(movie)} aria-label={`View ${movie.title}`}>
                  <span className="poster-glow"></span>
                  <span className="poster-emoji">{movie.emoji}</span>
                  <span className="poster-title">{movie.title}</span>
                  <span className="poster-year">{movie.duration} min · {movie.language}</span>
                  <span className="poster-rating">★ {movie.rating}</span>
                </button>
                <div className="movie-info">
                  <div>
                    <h3>{movie.title}</h3>
                    <p>{movie.duration} min · {movie.language}</p>
                  </div>
                  <button className="book-button" onClick={() => setSelectedMovie(movie)}>Book</button>
                </div>
              </article>
            ))}
            {filteredMovies.length === 0 && (
              <p className="empty-state">No movies found. Try another search.</p>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#"><span className="brand-icon">▶</span> CineBook<span className="brand-dot">.</span></a>
        <p>Made for movie lovers. Your next story awaits.</p>
        <span>© 2026 CineBook</span>
      </footer>

      {selectedMovie && (
        <div className="modal-backdrop" onClick={() => setSelectedMovie(null)}>
          <div className="movie-modal" onClick={(event) => event.stopPropagation()}>
            
{bookingConfirmation && (
  <div className="booking-confirmation">
    <h2>🎉 Booking Confirmed!</h2>
    <p>Your seat has been booked successfully.</p>

    <div className="booking-details">
      <p>
        <strong>Booking ID:</strong> {bookingConfirmation.id}
      </p>
      <p>
        <strong>Seat:</strong> {bookingConfirmation.seat?.seatNumber}
      </p>
      <p>
        <strong>Status:</strong> {bookingConfirmation.status}
      </p>
      <p>
        <strong>Booking Time:</strong>{' '}
        {bookingConfirmation.bookingTime
          ? new Date(bookingConfirmation.bookingTime).toLocaleString('en-IN')
          : 'N/A'}
      </p>
    </div>

    <button
      className="hero-button"
      onClick={() => {
        setBookingConfirmation(null)
        setSelectedMovie(null)
      }}
    >
      Done
    </button>
  </div>
)}

            <button className="modal-close" onClick={() => setSelectedMovie(null)}>×</button>
            {!bookingConfirmation && (
            <>
            <span className="modal-emoji">{selectedMovie.emoji}</span>
            <span className="eyebrow">YOUR NEXT MOVIE NIGHT</span>
            <h2>{selectedMovie.title}</h2>
            <p>{selectedMovie.year} · {selectedMovie.language} · {selectedMovie.genre}</p>
            <p>★ {selectedMovie.rating} / 10</p>
            <button className="hero-button" onClick={() => fetchShows(selectedMovie)}>
              Find show timings →
            </button>
            {showLoading && <p>Show timings load ho rahi hain...</p>}

{showError && <p className="error-message">{showError}</p>}

{!showLoading && !showError && shows.length === 0 && (
  <p>Is movie ke liye koi show available nahi hai.</p>
)}

{!showLoading && shows.length > 0 && (
  <div className="show-list">
    <h3>Available Shows</h3>

    {shows.map((show) => (
     <div className="show-card" key={show.id}>
  <p>
    {new Date(show.showDateTime).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })}
    </p>
    {seatLoading && <p>Seats load ho rahi hain...</p>}

{seatError && <p className="error-message">{seatError}</p>}

{!seatLoading && seats.length > 0 && (
  <div className="seat-section">
    <h3>Select your seat</h3>
    <div className="screen-label">SCREEN</div>
    <div className="seat-legend">
  <div>
    <span className="legend-seat available"></span>
    <span>Available</span>
  </div>

  <div>
    <span className="legend-seat selected"></span>
    <span>Selected</span>
  </div>

  <div>
    <span className="legend-seat booked"></span>
    <span>Booked</span>
  </div>
</div>

    <div className="seat-grid">
      {Array.from({ length: 10 }, (_, rowIndex) => {
  const rowLetter = String.fromCharCode(65 + rowIndex);

  const rowSeats = seats
  .filter((seat) => seat.seatNumber.startsWith(rowLetter))
  .sort((a, b) =>
    Number(a.seatNumber.slice(1)) - Number(b.seatNumber.slice(1))
  );

  return (
    <div className="seat-row" key={rowLetter}>
      {rowSeats.slice(0, 5).map((seat) => renderSeat(seat))}

      <div className="seat-aisle"></div>

      {rowSeats.slice(5).map((seat) => renderSeat(seat))}
    </div>
  );
})}
    </div>

    {selectedSeat && (
      <p>Selected seat: {selectedSeat.seatNumber}</p>
    )}
    
{selectedSeat && (
  <button
    className="hero-button"
    onClick={bookSelectedSeat}
  >
    Confirm Booking →
  </button>
)}
  </div>
)}

{!seatLoading && !seatError && seats.length === 0 && (
  <p>Is show ke liye seats available nahi hain.</p>
)}

  <p>{show.screenName}</p>
  <p>Total seats: {show.totalSeats}</p>

  <button
    className="hero-button"
    onClick={() => fetchSeats(show.id)}
  >
    Select Seats →
  </button>
  
</div>
    ))}
  </div>
   )}
         </>
        )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
