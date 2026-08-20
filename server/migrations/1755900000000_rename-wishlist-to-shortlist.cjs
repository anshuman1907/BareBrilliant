exports.up = (pgm) => {
  pgm.renameTable("wishlist_item", "shortlist_item");
  pgm.renameConstraint("shortlist_item", "wishlist_item_session_variant_key", "shortlist_item_session_variant_key");
};

exports.down = (pgm) => {
  pgm.renameConstraint("shortlist_item", "shortlist_item_session_variant_key", "wishlist_item_session_variant_key");
  pgm.renameTable("shortlist_item", "wishlist_item");
};
