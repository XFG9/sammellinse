// Canvas Setup
const canvas = document.getElementById('lensCanvas');
const ctx = canvas.getContext('2d');

// Konstanten
const CANVAS_WIDTH = canvas.width;
const CANVAS_HEIGHT = canvas.height;
const LENS_X = CANVAS_WIDTH / 2; // Linse in der Mitte
const OPTICAL_AXIS_Y = CANVAS_HEIGHT / 2; // Optische Achse in der Mitte
const SCALE = 1; // Skalierungsfaktor für die Darstellung

// Variablen
let objectDistance = 300; // Gegenstandsweite in "cm" (Pixel)
let objectHeight = 80; // Gegenstandsgröße in Pixel
let focalLength = 150; // Brennweite in "cm" (Pixel)

// DOM-Elemente
const objectPosSlider = document.getElementById('objectPosition');
const objectHeightSlider = document.getElementById('objectHeight');
const focalLengthSlider = document.getElementById('focalLength');

const objectPosValue = document.getElementById('objectPositionValue');
const objectHeightValue = document.getElementById('objectHeightValue');
const focalLengthValue = document.getElementById('focalLengthValue');

// Info-Panel Elemente
const infoObjectDist = document.getElementById('infoObjectDist');
const infoImageDist = document.getElementById('infoImageDist');
const infoObjectSize = document.getElementById('infoObjectSize');
const infoImageSize = document.getElementById('infoImageSize');
const infoMagnification = document.getElementById('infoMagnification');
const infoImageType = document.getElementById('infoImageType');

// Event Listeners
objectPosSlider.addEventListener('input', (e) => {
    objectDistance = parseInt(e.target.value);
    objectPosValue.textContent = `${objectDistance} cm`;
    draw();
});

objectHeightSlider.addEventListener('input', (e) => {
    objectHeight = parseInt(e.target.value);
    objectHeightValue.textContent = `${objectHeight} px`;
    draw();
});

focalLengthSlider.addEventListener('input', (e) => {
    focalLength = parseInt(e.target.value);
    focalLengthValue.textContent = `${focalLength} cm`;
    draw();
});

// Physikalische Berechnungen
function calculateImageProperties() {
    // Linsengleichung: 1/f = 1/g + 1/b
    // => b = (g * f) / (g - f)

    const g = objectDistance;
    const f = focalLength;

    if (Math.abs(g - f) < 0.1) {
        // Sonderfall: Gegenstand im Brennpunkt
        return {
            imageDistance: Infinity,
            imageHeight: 0,
            magnification: Infinity,
            isReal: false,
            isUpright: true
        };
    }

    const b = (g * f) / (g - f);

    // Abbildungsmaßstab: V = b/g = B/G
    const magnification = b / g;
    const imageHeight = magnification * objectHeight;

    // Bildart bestimmen
    const isReal = b > 0; // Reelles Bild wenn b > 0
    const isUpright = magnification > 0; // Aufrecht wenn V > 0

    return {
        imageDistance: b,
        imageHeight: imageHeight,
        magnification: magnification,
        isReal: isReal,
        isUpright: isUpright
    };
}

// Zeichenfunktionen
function drawOpticalAxis() {
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(0, OPTICAL_AXIS_Y);
    ctx.lineTo(CANVAS_WIDTH, OPTICAL_AXIS_Y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Beschriftung
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    ctx.fillText('Optische Achse', 10, OPTICAL_AXIS_Y - 10);
}

function drawLens() {
    const lensHeight = 200;
    const lensWidth = 20;

    // Linsenkörper (vereinfacht als Ellipse/Konvexform)
    ctx.strokeStyle = '#2c3e50';
    ctx.lineWidth = 4;
    ctx.fillStyle = 'rgba(135, 206, 250, 0.2)';

    ctx.beginPath();
    ctx.ellipse(
        LENS_X,
        OPTICAL_AXIS_Y,
        lensWidth,
        lensHeight / 2,
        0,
        0,
        2 * Math.PI
    );
    ctx.fill();
    ctx.stroke();

    // Vertikale Linie für Hauptebene
    ctx.strokeStyle = '#2c3e50';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(LENS_X, OPTICAL_AXIS_Y - lensHeight / 2);
    ctx.lineTo(LENS_X, OPTICAL_AXIS_Y + lensHeight / 2);
    ctx.stroke();

    // Beschriftung
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('L', LENS_X - 8, OPTICAL_AXIS_Y - lensHeight / 2 - 10);
}

function drawFocalPoints() {
    // Brennpunkt F (gegenstandsseitig)
    const focalPoint1X = LENS_X - focalLength;
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(focalPoint1X, OPTICAL_AXIS_Y, 5, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = '#e74c3c';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('F', focalPoint1X - 5, OPTICAL_AXIS_Y + 20);

    // Brennpunkt F' (bildseitig)
    const focalPoint2X = LENS_X + focalLength;
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(focalPoint2X, OPTICAL_AXIS_Y, 5, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = '#e74c3c';
    ctx.font = 'bold 14px Arial';
    ctx.fillText("F'", focalPoint2X - 8, OPTICAL_AXIS_Y + 20);
}

function drawObject() {
    const objectX = LENS_X - objectDistance;
    const objectTop = OPTICAL_AXIS_Y - objectHeight;

    // Gegenstand als Pfeil
    ctx.strokeStyle = '#27ae60';
    ctx.fillStyle = '#27ae60';
    ctx.lineWidth = 3;

    // Schaft
    ctx.beginPath();
    ctx.moveTo(objectX, OPTICAL_AXIS_Y);
    ctx.lineTo(objectX, objectTop);
    ctx.stroke();

    // Pfeilspitze
    const arrowSize = 10;
    ctx.beginPath();
    ctx.moveTo(objectX, objectTop);
    ctx.lineTo(objectX - arrowSize / 2, objectTop + arrowSize);
    ctx.lineTo(objectX + arrowSize / 2, objectTop + arrowSize);
    ctx.closePath();
    ctx.fill();

    // Beschriftung
    ctx.fillStyle = '#27ae60';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('G', objectX - 15, objectTop - 5);
}

function drawRays(imageProps) {
    const objectX = LENS_X - objectDistance;
    const objectTop = OPTICAL_AXIS_Y - objectHeight;

    // 1. Parallelstrahl (rot)
    drawParallelRay(objectX, objectTop, imageProps);

    // 2. Brennpunktstrahl (türkis)
    drawFocalRay(objectX, objectTop, imageProps);

    // 3. Mittelpunktstrahl (hellgrün)
    drawPrincipalRay(objectX, objectTop, imageProps);
}

function drawParallelRay(objectX, objectTop, imageProps) {
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 2;
    ctx.setLineDash([]);

    ctx.beginPath();
    // Vom Gegenstand zur Linse (parallel zur optischen Achse)
    ctx.moveTo(objectX, objectTop);
    ctx.lineTo(LENS_X, objectTop);

    // Nach der Linse durch den Brennpunkt F'
    const focalPointX = LENS_X + focalLength;

    if (imageProps.isReal) {
        // Reelles Bild: Strahl geht durch F'
        ctx.lineTo(focalPointX, OPTICAL_AXIS_Y);

        // Verlängerung
        const extendX = CANVAS_WIDTH;
        const slope = (OPTICAL_AXIS_Y - objectTop) / (focalPointX - LENS_X);
        const extendY = OPTICAL_AXIS_Y + slope * (extendX - focalPointX);
        ctx.lineTo(extendX, extendY);
    } else {
        // Virtuelles Bild: Strahl wird gebrochen, scheint von F' zu kommen
        const direction = (OPTICAL_AXIS_Y - objectTop) / (focalPointX - LENS_X);
        const extendX = CANVAS_WIDTH;
        const extendY = objectTop + direction * (extendX - LENS_X);
        ctx.lineTo(extendX, extendY);

        // Gestrichelte Linie zurück zum Brennpunkt
        ctx.stroke();
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(LENS_X, objectTop);
        ctx.lineTo(focalPointX, OPTICAL_AXIS_Y);
    }

    ctx.stroke();
    ctx.setLineDash([]);
}

function drawFocalRay(objectX, objectTop, imageProps) {
    ctx.strokeStyle = '#4ecdc4';
    ctx.lineWidth = 2;
    ctx.setLineDash([]);

    const focalPointX = LENS_X - focalLength;

    ctx.beginPath();
    // Vom Gegenstand zum gegenstandsseitigen Brennpunkt F
    ctx.moveTo(objectX, objectTop);
    ctx.lineTo(focalPointX, OPTICAL_AXIS_Y);
    ctx.lineTo(LENS_X, objectTop + (OPTICAL_AXIS_Y - objectTop) * (LENS_X - objectX) / (focalPointX - objectX));

    // Nach der Linse parallel zur optischen Achse
    const yAtLens = objectTop + (OPTICAL_AXIS_Y - objectTop) * (LENS_X - objectX) / (focalPointX - objectX);
    ctx.lineTo(CANVAS_WIDTH, yAtLens);

    ctx.stroke();
}

function drawPrincipalRay(objectX, objectTop, imageProps) {
    ctx.strokeStyle = '#95e1d3';
    ctx.lineWidth = 2;
    ctx.setLineDash([]);

    ctx.beginPath();
    // Vom Gegenstand durch den Linsenmittelpunkt (unabgelenkt)
    ctx.moveTo(objectX, objectTop);
    ctx.lineTo(LENS_X, OPTICAL_AXIS_Y);

    // Gerade Linie weiterführen
    const slope = (OPTICAL_AXIS_Y - objectTop) / (LENS_X - objectX);
    const extendX = CANVAS_WIDTH;
    const extendY = OPTICAL_AXIS_Y + slope * (extendX - LENS_X);
    ctx.lineTo(extendX, extendY);

    ctx.stroke();
}

function drawImage(imageProps) {
    if (!isFinite(imageProps.imageDistance)) {
        return; // Kein Bild bei g = f
    }

    const imageX = LENS_X + imageProps.imageDistance;

    // Prüfen ob Bild im sichtbaren Bereich
    if (imageX < 0 || imageX > CANVAS_WIDTH) {
        // Bild außerhalb des Canvas - Hinweis anzeigen
        if (imageProps.isReal) {
            ctx.fillStyle = '#e74c3c';
            ctx.font = '14px Arial';
            ctx.fillText('Bild außerhalb des sichtbaren Bereichs →', CANVAS_WIDTH - 280, 30);
        }
        return;
    }

    if (imageProps.isReal) {
        // Reelles Bild (umgekehrt)
        const imageTop = OPTICAL_AXIS_Y + imageProps.imageHeight; // + weil umgekehrt

        ctx.strokeStyle = '#e67e22';
        ctx.fillStyle = '#e67e22';
        ctx.lineWidth = 3;

        // Schaft
        ctx.beginPath();
        ctx.moveTo(imageX, OPTICAL_AXIS_Y);
        ctx.lineTo(imageX, imageTop);
        ctx.stroke();

        // Pfeilspitze (nach unten zeigend bei realem Bild)
        const arrowSize = 10;
        ctx.beginPath();
        if (imageProps.imageHeight > 0) {
            ctx.moveTo(imageX, imageTop);
            ctx.lineTo(imageX - arrowSize / 2, imageTop - arrowSize);
            ctx.lineTo(imageX + arrowSize / 2, imageTop - arrowSize);
        } else {
            ctx.moveTo(imageX, imageTop);
            ctx.lineTo(imageX - arrowSize / 2, imageTop + arrowSize);
            ctx.lineTo(imageX + arrowSize / 2, imageTop + arrowSize);
        }
        ctx.closePath();
        ctx.fill();

        // Beschriftung
        ctx.fillStyle = '#e67e22';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('B', imageX + 10, imageTop - 5);
    } else {
        // Virtuelles Bild (aufrecht, gestrichelt)
        const imageTop = OPTICAL_AXIS_Y - Math.abs(imageProps.imageHeight);

        ctx.strokeStyle = '#9b59b6';
        ctx.fillStyle = '#9b59b6';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);

        // Schaft
        ctx.beginPath();
        ctx.moveTo(imageX, OPTICAL_AXIS_Y);
        ctx.lineTo(imageX, imageTop);
        ctx.stroke();

        ctx.setLineDash([]);

        // Pfeilspitze
        const arrowSize = 10;
        ctx.beginPath();
        ctx.moveTo(imageX, imageTop);
        ctx.lineTo(imageX - arrowSize / 2, imageTop + arrowSize);
        ctx.lineTo(imageX + arrowSize / 2, imageTop + arrowSize);
        ctx.closePath();
        ctx.fill();

        // Beschriftung
        ctx.fillStyle = '#9b59b6';
        ctx.font = 'bold 14px Arial';
        ctx.fillText("B'", imageX + 10, imageTop - 5);
        ctx.fillText('(virtuell)', imageX - 30, imageTop - 20);
    }
}

function updateInfoPanel(imageProps) {
    infoObjectDist.textContent = `${objectDistance} cm`;

    if (isFinite(imageProps.imageDistance)) {
        infoImageDist.textContent = `${imageProps.imageDistance.toFixed(1)} cm`;
        infoImageSize.textContent = `${Math.abs(imageProps.imageHeight).toFixed(1)} px`;
        infoMagnification.textContent = `${imageProps.magnification.toFixed(2)}`;
    } else {
        infoImageDist.textContent = '∞ (unendlich)';
        infoImageSize.textContent = '∞';
        infoMagnification.textContent = '∞';
    }

    infoObjectSize.textContent = `${objectHeight} px`;

    // Bildart
    let imageType = '';
    if (!isFinite(imageProps.imageDistance)) {
        imageType = 'Kein Bild (g = f)';
    } else if (imageProps.isReal) {
        imageType = 'Reell, umgekehrt, verkleinert/vergrößert';
    } else {
        imageType = 'Virtuell, aufrecht, vergrößert (Lupe)';
    }
    infoImageType.textContent = imageType;
}

// Hauptzeichenfunktion
function draw() {
    // Canvas leeren
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Bildparameter berechnen
    const imageProps = calculateImageProperties();

    // Zeichnen
    drawOpticalAxis();
    drawFocalPoints();
    drawLens();
    drawObject();
    drawRays(imageProps);
    drawImage(imageProps);

    // Info-Panel aktualisieren
    updateInfoPanel(imageProps);
}

// Initiale Werte setzen
objectPosValue.textContent = `${objectDistance} cm`;
objectHeightValue.textContent = `${objectHeight} px`;
focalLengthValue.textContent = `${focalLength} cm`;

// Initial zeichnen
draw();
