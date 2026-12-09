const TicketEventChile = require('../models/TicketEventChile');

exports.getAll = async (req, res) => {
  try {
    const tickets = await TicketEventChile.findAll();
    res.json(tickets);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getOne = async (req, res) => {
  try {
    const ticket = await TicketEventChile.findByPk(req.params.id);
    ticket ? res.json(ticket) : res.status(404).json({ error: "No encontrado" });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getByTicketNumber = async (req, res) => {
  try {
    const ticket = await TicketEventChile.findOne({ where: { numero_boleto: req.params.ticket_number } });
    ticket ? res.json(ticket) : res.status(404).json({ error: "Ticket no encontrado" });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.create = async (req, res) => {
  try {
    const ticket = await TicketEventChile.create(req.body);
    res.status(201).json(ticket);
  } catch (error) { res.status(400).json({ error: error.message, details: error.errors ? error.errors.map(e => ({ field: e.path, message: e.message })) : undefined }); }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await TicketEventChile.update(req.body, { where: { id: req.params.id } });
    updated ? res.json({ msg: "Actualizado" }) : res.status(404).json({ error: "No encontrado" });
  } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await TicketEventChile.destroy({ where: { id: req.params.id } });
    deleted ? res.json({ msg: "Eliminado" }) : res.status(404).json({ error: "No encontrado" });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
