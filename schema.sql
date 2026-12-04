-- Optional schema for a future database-backed visitor guestbook.
-- GitHub Pages cannot execute SQL; the current static site stores notes in
-- each visitor's browser instead.
CREATE TABLE visitor_notes (
    id INTEGER PRIMARY KEY,
    visitor_name VARCHAR(40) NOT NULL,
    note_text VARCHAR(280) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
