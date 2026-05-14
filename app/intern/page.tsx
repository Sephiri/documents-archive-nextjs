'use client'; // next.js ist standardmäßig serverseitig, daher hier explizit clientseitig machen, damit man useState verwenden kann
import { useState } from 'react';

export default function Home() {
  const [mode, setMode] = useState('login'); // [x, xFunktion]: x = state der sich ändert, xFunktion = Funktion um den state zu ändern, useState(y): y = initial state

    // seitliche Navbar mit den Main kategorien: Protokolle, Statuten, Upload 
    // Unterkategorie: AV, AC, DaC, CC
    // Hauptteil: Dokumentenliste mit Filtermöglichkeiten (z.B. Kategorie, Jahr, Schlagwörter)
    // wenn datei angeklikt wird -> Vorschau pdf oder md und Möglichkeit zum Download
  return (
    <main className="flex justify-center h-screen items-center flex-col gap-8">
      <h1 className="">Protokolle und Dokumenten Archiv</h1>
    </main>
  );
}
