/*
  Identidad sonora de Sunixia.
  Efectos generados mediante Web Audio API.
  No requiere archivos de audio externos.
*/

const CLAVE_SONIDO = "sunixia-sonido";

let contexto: AudioContext | null = null;

export function sonidoActivo(): boolean {
  try {
    return localStorage.getItem(CLAVE_SONIDO) === "si";
  } catch {
    return false;
  }
}

export function cambiarSonido(activo: boolean): void {
  try {
    localStorage.setItem(CLAVE_SONIDO, activo ? "si" : "no");
  } catch {
    // El navegador puede restringir el almacenamiento.
  }

  if (!activo && contexto?.state === "running") {
    void contexto.suspend().catch(() => {});
  }
}

async function obtenerContexto(): Promise<AudioContext | null> {
  try {
    if (!contexto) {
      contexto = new AudioContext();
    }

    if (contexto.state === "suspended") {
      await contexto.resume();
    }

    return contexto.state === "running" ? contexto : null;
  } catch {
    return null;
  }
}

async function reproducirNotas(frecuencias: number[], duracion: number): Promise<void> {
  if (!sonidoActivo()) return;

  const audio = await obtenerContexto();

  if (!audio || !sonidoActivo()) return;

  const inicio = audio.currentTime;

  frecuencias.forEach((frecuencia, indice) => {
    const oscilador = audio.createOscillator();
    const volumen = audio.createGain();

    const tiempo = inicio + indice * duracion;

    oscilador.type = "sine";
    oscilador.frequency.setValueAtTime(frecuencia, tiempo);

    volumen.gain.setValueAtTime(0.001, tiempo);

    volumen.gain.exponentialRampToValueAtTime(0.15, tiempo + 0.02);

    volumen.gain.exponentialRampToValueAtTime(0.001, tiempo + duracion);

    oscilador.connect(volumen);
    volumen.connect(audio.destination);

    oscilador.start(tiempo);
    oscilador.stop(tiempo + duracion);

    oscilador.onended = () => {
      oscilador.disconnect();
      volumen.disconnect();
    };
  });
}

// Sonido al activar los efectos sonoros.

export function sonidoActivacion() {
  return reproducirNotas([523, 659], 0.12);
}

// Sonido suave al cambiar de página.

export function sonidoNavegacion() {
  return reproducirNotas([440], 0.1);
}

// Sonido al agregar un producto al carrito.

export function sonidoCarrito() {
  return reproducirNotas([660, 880], 0.15);
}

// Sonido al finalizar una compra.

export function sonidoCompra() {
  return reproducirNotas([523, 659, 784, 1047], 0.12);
}
