"use client"

import { useSyncExternalStore } from "react"

const ZONE = "America/New_York"

function formatTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: ZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date())
}

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 30_000)
  return () => window.clearInterval(id)
}

export function LocalClock() {
  const time = useSyncExternalStore(subscribe, formatTime, () => "")

  return <span className="tabular-nums">Ithaca{time ? ` ${time}` : ""}</span>
}
