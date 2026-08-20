// An order draft is the "Confirm Your Selection" record: a design + natural-diamond
// configuration an advisor has finalised with a client over /chat, ready for the
// client to review and pay the 50% advance. Nothing in this codebase auto-creates one
// (that stays a manual, advisor-led step — the engineered Bare Brief is out of scope);
// this table + its API is the customer-facing review/confirm/download surface only.
exports.up = (pgm) => {
  pgm.createTable("order_draft", {
    id: "id",
    design_name: { type: "text", notNull: true },
    design_slug: { type: "text" },
    design_image_url: { type: "text" },
    metal: { type: "text", notNull: true },
    ring_size: { type: "text" },
    centre_diamond_description: { type: "text", notNull: true },
    gia_report_number: { type: "text" },
    centre_stone_dimensions: { type: "text" },
    accent_diamonds_description: { type: "text" },
    engraving: { type: "text" },
    creation_target_days: { type: "integer", notNull: true, default: 15 },
    price_centre_diamond: { type: "numeric(12,2)", notNull: true },
    price_accent_diamonds: { type: "numeric(12,2)", notNull: true, default: 0 },
    price_metal: { type: "numeric(12,2)", notNull: true },
    price_making: { type: "numeric(12,2)", notNull: true },
    price_gst: { type: "numeric(12,2)", notNull: true },
    status: { type: "text", notNull: true, default: "pending" },
    order_id: { type: "integer", references: "customer_order", onDelete: "SET NULL" },
    created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
  });
};

exports.down = (pgm) => {
  pgm.dropTable("order_draft");
};
