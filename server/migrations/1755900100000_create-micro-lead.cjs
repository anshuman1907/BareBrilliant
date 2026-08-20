exports.up = (pgm) => {
  pgm.createTable("micro_lead", {
    id: "id",
    name: { type: "text", notNull: true },
    whatsapp: { type: "text", notNull: true },
    budget: { type: "numeric(12,2)" },
    shape: { type: "text" },
    source: { type: "text", notNull: true },
    created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
  });
};

exports.down = (pgm) => {
  pgm.dropTable("micro_lead");
};
