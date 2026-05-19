export type ProtocolType = "av" | "ac" | "dac" | "cc"

export type ProtocolEntry = {
  id: string
  type: ProtocolType
  name: string
  semester: string
  date: string
}

export const protocolTypeLabels: Record<ProtocolType, string> = {
  av: "AV-Protokolle",
  ac: "AC-Protokolle",
  dac: "DaC-Protokolle",
  cc: "CC-Protokolle",
}

export const protocolEntries: ProtocolEntry[] = [
  {
    id: "dac-2025-01-18",
    type: "dac",
    name: "DaC Sitzung Januar",
    semester: "WS 2024/25",
    date: "2025-01-18",
  },
  {
    id: "dac-2025-04-12",
    type: "dac",
    name: "DaC Sitzung April",
    semester: "SS 2025",
    date: "2025-04-12",
  },
  {
    id: "dac-2025-06-21",
    type: "dac",
    name: "DaC Sitzung Juni",
    semester: "SS 2025",
    date: "2025-06-21",
  },
  {
    id: "cc-2024-11-09",
    type: "cc",
    name: "CC Sitzung November",
    semester: "WS 2024/25",
    date: "2024-11-09",
  },
  {
    id: "cc-2025-02-15",
    type: "cc",
    name: "CC Sitzung Februar",
    semester: "WS 2024/25",
    date: "2025-02-15",
  },
  {
    id: "cc-2025-05-10",
    type: "cc",
    name: "CC Sitzung Mai",
    semester: "SS 2025",
    date: "2025-05-10",
  },
  {
    id: "av-2025-03-22",
    type: "av",
    name: "AV Sitzung Maerz",
    semester: "SS 2025",
    date: "2025-03-22",
  },
  {
    id: "ac-2025-03-08",
    type: "ac",
    name: "AC Sitzung Maerz",
    semester: "SS 2025",
    date: "2025-03-08",
  },
]
