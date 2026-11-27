<script lang="ts">
  let step = $state(1);

  const nextStep = () => (step = 2);
  const previewStep = () => (step = 1);

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    console.log({ data });
  };
</script>

<section>
  <h3>Crear Canto</h3>
  <form onsubmit={handleSubmit}>
    {#if step === 1}
      <fieldset>
        <legend>1. Informacion del canto</legend>
        <label id="page">
          Página
          <input required name="page" type="number" min="1" max="999" />
        </label>
        <label id="title">
          Titulo
          <input required name="title" type="text" />
        </label>
        <label id="subtitle">
          Subtitulo
          <input required name="subtitle" type="text" />
        </label>
        <label id="capo">
          Capotraste
          <input required name="capo" type="number" min="0" max="12" />
        </label>
        <label id="stage">
          Etapa del camino
          <select required name="stage">
            <option value="" disabled>Seleccionar camino</option>
            <option>Precatecumenado</option>
            <option>Catecumenado</option>
          </select>
        </label>
        <label id="catogories">
          Etapa del camino
          <select required name="categories" multiple>
            <option value="" disabled>Seleccionar categorías</option>
            <option>Salmo</option>
            <option>Pascua</option>
            <option>Cuaresma</option>
          </select>
        </label>
      </fieldset>
      <button type="button" onclick={nextStep}>Siguiente</button>
    {:else if step === 2}
      <fieldset>
        <legend>2. Letra y acordes</legend>
      </fieldset>
      <button type="button" onclick={previewStep}>Volver</button>
      <button type="submit">Guardar</button>
    {/if}
  </form>
</section>

<style>
  label {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-weight: bold;
  }
  fieldset {
    display: flex;
    flex-direction: column;
  }
</style>
