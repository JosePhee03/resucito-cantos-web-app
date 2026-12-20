export default class DatabaseStorage {
  async saveInitialDatabase() {
    const dbName = "es_2019";
    // 1. Descargar la base de datos original.
    const response = await fetch("db/es_2019.sqlite");

    if (!response.ok) {
      throw new Error("No se pudo descargar canciones.sqlite");
    }

    const buffer = await response.arrayBuffer();

    // 2. Obtener el directorio raíz de OPFS.
    const root = await navigator.storage.getDirectory();

    // 3. Crear el archivo en OPFS.
    const fileHandle = await root.getFileHandle("es.sqlite", {
      create: true,
    });

    // 4. Escribir los datos.
    const writable = await fileHandle.createWritable();

    await writable.write(buffer);
    await writable.close();

    // 5. Verificar el archivo guardado.
    const savedFile = await fileHandle.getFile();

    return {
      name: savedFile.name,
      size: savedFile.size,
      lastModified: savedFile.lastModified,
      success: savedFile.size === buffer.byteLength,
    };
  }
}
