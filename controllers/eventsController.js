const { store, getNextId } = require("../data/store");

function validateEventPayload(body) {
  const { title, venue, date, price, capacity } = body;

  if (
    !title || typeof title !== "string" || !title.trim() ||
    !venue || typeof venue !== "string" || !venue.trim() ||
    !date || typeof date !== "string" || !date.trim() ||
    price === undefined || price === null || Number.isNaN(Number(price)) || Number(price) < 0 ||
    capacity === undefined || capacity === null || !Number.isInteger(Number(capacity)) || Number(capacity) <= 0
  ) {
    return "Required fields: 'title' (string), 'venue' (string), 'date' (string), 'price' (number >= 0), and 'capacity' (positive integer).";
  }

  return null;
}

function getAllEvents(req, res) {
  return res.status(200).json(store.events);
}

function getEventById(req, res) {
  const id = Number(req.params.id);
  const event = store.events.find((e) => e.id === id);

  if (!event) {
    return res.status(404).json({ error: `Event with id ${req.params.id} not found.` });
  }

  return res.status(200).json(event);
}

function createEvent(req, res) {
  const validationError = validateEventPayload(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { title, venue, date, price, capacity } = req.body;
  const newEvent = {
    id: getNextId(store.events),
    title: title.trim(),
    venue: venue.trim(),
    date: date.trim(),
    price: Number(price),
    capacity: Number(capacity),
  };

  store.events.push(newEvent);
  return res.status(201).json(newEvent);
}

function updateEvent(req, res) {
  const id = Number(req.params.id);
  const index = store.events.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Event with id ${req.params.id} not found.` });
  }

  const validationError = validateEventPayload(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { title, venue, date, price, capacity } = req.body;
  const updatedEvent = {
    id: store.events[index].id,
    title: title.trim(),
    venue: venue.trim(),
    date: date.trim(),
    price: Number(price),
    capacity: Number(capacity),
  };

  store.events[index] = updatedEvent;
  return res.status(200).json(updatedEvent);
}

function deleteEvent(req, res) {
  const id = Number(req.params.id);
  const index = store.events.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Event with id ${req.params.id} not found.` });
  }

  const [deletedEvent] = store.events.splice(index, 1);
  return res.status(200).json({ message: "Event deleted.", event: deletedEvent });
}

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};