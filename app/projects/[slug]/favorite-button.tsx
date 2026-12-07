"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      className="mt-4 rounded border px-3 py-2"
      onClick={() => setIsFavorited((favorited) => !favorited)}
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
