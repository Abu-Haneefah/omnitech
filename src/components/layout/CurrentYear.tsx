"use client";

import { startTransition, useEffect, useState } from "react";

export default function CurrentYear() {
  const [year, setYear] = useState("");
  useEffect(() => startTransition(() => setYear(String(new Date().getFullYear()))), []);
  return year;
}
