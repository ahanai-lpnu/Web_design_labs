const Device = require("../models/device.model.js");
const { Op } = require("sequelize");

exports.create = (req, res) => {
  if (!req.body || !req.body.title) {
    return res.status(400).send({
      message: "Content can not be empty!"
    });
  }

  const device = {
    title: req.body.title,
    description: req.body.description,
    price: parseFloat(req.body.price),
    type: req.body.type
  };

  Device.create(device)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Device."
      });
    });
};

exports.findAll = (req, res) => {
  const search = req.query.search;
  
  const condition = search
    ? {
        [Op.or]: [
          { title: { [Op.like]: `%${search}%` } },
          { description: { [Op.like]: `%${search}%` } },
        ],
      }
    : null;

  Device.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving devices.",
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Device.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Device with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Device with requested id=" + id
      });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  Device.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Device was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Device with id=${id}. Maybe Device was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Device with id=" + id
      });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Device.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Device was deleted successfully."
        });
      } else {
        res.send({
          message: `Cannot delete Device with specified id=${id}. Maybe Device was not found.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Device with specified id=" + id
      });
    });
};

