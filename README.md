# Sammellinse Simulation - Physik Projekt

Eine interaktive Web-Anwendung zur Visualisierung und Simulation einer konvergierenden Linse (Sammellinse) für den Physikunterricht.

## Funktionen

### Interaktive Steuerung
- **Gegenstandsposition (g)**: Verschieben des Gegenstands entlang der optischen Achse
- **Gegenstandsgröße (G)**: Ändern der Höhe des Gegenstands
- **Brennweite (f)**: Anpassen der Brennweite der Linse

### Physikalisch korrekte Darstellung

Die App simuliert die drei charakteristischen Strahlen einer Sammellinse:

1. **Parallelstrahl (rot)**: Verläuft parallel zur optischen Achse und wird durch den bildseitigen Brennpunkt F' gebrochen
2. **Brennpunktstrahl (türkis)**: Verläuft durch den gegenstandsseitigen Brennpunkt F und wird parallel zur optischen Achse gebrochen
3. **Mittelpunktstrahl (hellgrün)**: Verläuft durch den Linsenmittelpunkt und wird nicht abgelenkt

### Physikalische Grundlagen

Die Simulation basiert auf folgenden physikalischen Gesetzen:

#### Linsengleichung
```
1/f = 1/g + 1/b
```
- `f` = Brennweite
- `g` = Gegenstandsweite
- `b` = Bildweite

#### Abbildungsmaßstab
```
V = b/g = B/G
```
- `V` = Abbildungsmaßstab (Vergrößerung)
- `B` = Bildgröße
- `G` = Gegenstandsgröße

### Bildarten

Die App zeigt verschiedene Bildarten abhängig von der Gegenstandsposition:

1. **g > 2f**: Reelles, verkleinertes, umgekehrtes Bild
2. **g = 2f**: Reelles, gleichgroßes, umgekehrtes Bild
3. **f < g < 2f**: Reelles, vergrößertes, umgekehrtes Bild
4. **g = f**: Kein Bild (Strahlen verlaufen parallel)
5. **g < f**: Virtuelles, vergrößertes, aufrechtes Bild (Lupenwirkung)

## Verwendung

1. Öffne die Datei `index.html` in einem modernen Webbrowser
2. Verwende die Schieberegler, um:
   - Die Position des Gegenstands zu ändern
   - Die Größe des Gegenstands anzupassen
   - Die Brennweite der Linse zu verändern
3. Beobachte in Echtzeit:
   - Den Verlauf der drei charakteristischen Strahlen
   - Die Position und Größe des entstehenden Bildes
   - Die physikalischen Parameter im Info-Panel

## Technische Details

- **HTML5 Canvas** für die grafische Darstellung
- **Vanilla JavaScript** für die Physik-Simulation
- **CSS3** für modernes, responsives Design
- Keine externen Abhängigkeiten erforderlich

## Lernziele

Diese App hilft beim Verständnis von:
- Funktionsweise einer Sammellinse
- Strahlengang bei verschiedenen Gegenstandspositionen
- Entstehung reeller und virtueller Bilder
- Anwendung der Linsengleichung
- Unterschied zwischen reellen und virtuellen Bildern
- Lupenwirkung bei kurzen Gegenstandsweiten

## Browser-Kompatibilität

Die App funktioniert in allen modernen Browsern:
- Chrome/Edge (empfohlen)
- Firefox
- Safari
- Opera

## Autor

Erstellt für ein Schulprojekt im Fach Physik zum Thema "Sammellinse"

## Lizenz

Dieses Projekt ist für Bildungszwecke frei verwendbar.