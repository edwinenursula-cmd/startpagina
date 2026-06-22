<div class="container">

  <header class="header">

    <div class="logo">
      <span class="blue">S</span>
      <span class="red">T</span>
      <span class="orange">A</span>
      <span class="purple">R</span>
      <span class="green">T</span>
      <span class="blue">P</span>
      <span class="red">A</span>
      <span class="orange">G</span>
      <span class="purple">I</span>
      <span class="green">N</span>
      <span class="blue">A</span>
    </div>

    <div class="searchbox">
      <form
        action="https://www.google.com/search"
        method="GET"
        target="_blank"
      >
        <input
          type="text"
          name="q"
          placeholder="Zoek op internet..."
        />

        <button type="submit">
          Zoeken
        </button>
      </form>
    </div>

  </header>

  <section class="toolbar">

    <h2>Startpagina</h2>

    <button id="addTileBtn">
      + Nieuwe tegel
    </button>

  </section>

  <section id="tiles" class="tiles">
  </section>

</div>

<!-- Modal -->

<div id="tileModal" class="modal hidden">

  <div class="modal-content">

    <h3>Tegel beheren</h3>

    <label>
      Naam
      <input
        type="text"
        id="siteName"
        placeholder="Bijv. YouTube"
      />
    </label>

    <label>
      URL
      <input
        type="url"
        id="siteUrl"
        placeholder="https://youtube.com"
      />
    </label>

    <label>
      Icoon URL (optioneel)
      <input
        type="url"
        id="siteIcon"
        placeholder="https://..."
      />
    </label>

    <div class="modal-buttons">

      <button id="saveTile">
        Opslaan
      </button>

      <button id="deleteTile">
        Verwijderen
      </button>

      <button id="cancelTile">
        Annuleren
      </button>

    </div>

  </div>

</div>