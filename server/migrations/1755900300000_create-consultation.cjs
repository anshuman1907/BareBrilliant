exports.up = (pgm) => {
  pgm.createTable("consultation", {
    id: "id",
    name: { type: "text", notNull: true },
    phone: { type: "text", notNull: true },
    email: { type: "text" },
    consultation_type: { type: "text", notNull: true },
    slot: { type: "text", notNull: true },
    product_context: { type: "text" },
    source: { type: "text", notNull: true },
    created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
  });
};

exports.down = (pgm) => {
  pgm.dropTable("consultation");
};
