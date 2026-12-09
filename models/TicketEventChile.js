const { DataTypes, Sequelize } = require("sequelize");
const sequelize = require("../config/db");

const TicketEventChile = sequelize.define(
  "TicketEventChile",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    // Identificación y Tótem
    numero_boleto: {
      type: DataTypes.STRING(50),
      unique: "unique_numero_boleto_chile",
    },
    codigo_reserva: DataTypes.STRING(50),
    id_totem: DataTypes.STRING(50),
    ubicacion_totem: DataTypes.STRING(150),
    id_pos: DataTypes.STRING(50),

    // Pasajero
    nombre_pasajero: DataTypes.STRING(100),
    apellido_pasajero: DataTypes.STRING(100),
    rut_documento: DataTypes.STRING(50),
    tipo_documento: DataTypes.STRING(50),
    correo: DataTypes.STRING(150),
    telefono: DataTypes.STRING(50),

    // Asiento y Viaje
    numero_asiento: DataTypes.STRING(10),
    clase_asiento: DataTypes.STRING(50),
    id_viaje: DataTypes.STRING(50),
    origen: DataTypes.STRING(150),
    destino: DataTypes.STRING(150),
    fecha_salida: DataTypes.DATEONLY,
    hora_salida: DataTypes.TIME,
    hora_llegada: DataTypes.TIME,
    duracion: DataTypes.STRING(20),
    empresa_bus: DataTypes.STRING(50),
    es_ida_y_vuelta: DataTypes.BOOLEAN,
    boleto_vuelta: DataTypes.STRING(50),

    // Precios, Remarcaje y Convenios
    precio_asiento: DataTypes.INTEGER,
    remarcaje: DataTypes.INTEGER,
    cargo_servicio: DataTypes.INTEGER,
    descuento_clp: DataTypes.INTEGER,
    tipo_descuento: DataTypes.STRING(30),
    descuento_convenio: DataTypes.STRING(50),
    nombre_convenio: DataTypes.STRING(100),
    codigo_convenio: DataTypes.STRING(50),
    monto_final: DataTypes.INTEGER,
    total_reserva: DataTypes.INTEGER,

    // Pago y Auditoría
    estado_pago: DataTypes.STRING(20),
    tipo_pago: DataTypes.STRING(50),
    codigo_autorizacion: DataTypes.STRING(50),
    token_pago: DataTypes.STRING(100),
    es_simulacion: DataTypes.BOOLEAN,
    fecha_creacion: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
  },
  {
    tableName: "ticket_events_chile",
    timestamps: false,
  }
);

module.exports = TicketEventChile;
