import { useCallback, useEffect, useState } from "react";
import { get, ref } from "firebase/database";
import { db } from "../firebase/config.js";

// The exported JSON uses "solar-system" as its top-level key. Project 5's code
// looked for "solarSystem", which never matched, so both are checked here.
const DATA_PATHS = ["solar-system", "solarSystem"];

// Firebase can return lists as arrays or as {0: ..., 1: ...} objects.
function toList(value) {
  if (!value) {
    return [];
  }
  return Array.isArray(value) ? value.filter(Boolean) : Object.values(value);
}

function normalize(data) {
  return toList(data.categories).map((category) => ({
    ...category,
    worlds: toList(category.worlds).map((world) => ({
      ...world,
      sections: toList(world.sections).map((section) => ({
        ...section,
        paragraphs: toList(section.paragraphs),
      })),
    })),
  }));
}

async function fetchCategories() {
  let lastError = new Error("No solar system data was found in the database.");
  for (const path of DATA_PATHS) {
    try {
      const snapshot = await get(ref(db, path));
      if (snapshot.exists()) {
        return normalize(snapshot.val());
      }
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

// Loads the solar system data from Firebase once and exposes a retry.
export default function useSolarSystem() {
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetchCategories()
      .then((result) => {
        if (!cancelled) {
          setCategories(result);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setStatus("loading");
    setAttempt((count) => count + 1);
  }, []);

  return { categories, status, retry };
}
