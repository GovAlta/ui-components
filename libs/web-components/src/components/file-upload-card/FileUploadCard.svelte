<svelte:options customElement="goa-file-upload-card" />

<script lang="ts">
  import { onMount } from "svelte";
  import { getTranslations } from "../../common/localization";

  // Public

  /** @required The name of the uploaded file to display. */
  export let filename: string;
  /** @required The file size in bytes. Displayed in a human-readable format (KB, MB). */
  export let size: number;
  /** The MIME type of the file. Used to determine the file type icon. */
  export let type: string = "";
  /** Upload progress percentage from 0-100. Use -1 to indicate upload is complete. */
  export let progress: number = -1;
  /** Error message to display. When set, the card shows an error state with a cancel button. */
  export let error: string = "";
  /** Sets a data-testid attribute for automated testing. */
  export let testid: string = "";

  // Private

  let _status: "uploading" | "uploaded" | "error" = "uploading";
  let _rootEl: HTMLElement;
  let _fileIcon: string = "goa-file";
  let _translations = getTranslations();

  // Reactive

  $: _status =
    (error && "error") ||
    (progress >= 0 && progress < 100 && "uploading") ||
    "uploaded";

  $: _fileIcon = filename && type && getFiletypeIcon(filename, type);

  onMount(() => {
    _translations = getTranslations(_rootEl);
  });

  // Functions

  function getFiletypeIcon(filename: string, type: string): string {
    // file extensions
    const parts = filename.split(".");
    const ext = parts[parts.length - 1];
    const extTypeIcon =
      (ext === "xlxs" && "goa-xls") ||
      (ext === "xls" && "goa-xls") ||
      (ext === "zip" && "goa-zip") ||
      (ext === "docx" && "goa-doc") ||
      (ext === "doc" && "goa-doc") ||
      (ext === "pptx" && "goa-ppt") ||
      (ext === "ppt" && "goa-ppt") ||
      (ext === "pdf" && "goa-pdf") ||
      (ext === "html" && "goa-html");

    if (extTypeIcon) return extTypeIcon;

    // mimetype
    const mimeTypeIcon =
      (type === "application/vnd.ms-powerpoint" && "goa-ppt") ||
      (type.includes("presentationml") && "goa-ppt") ||
      (type.includes("wordprocessingml") && "goa-doc") ||
      (type.includes("spreadsheet") && "goa-xls") ||
      (type.startsWith("video") && "goa-video") ||
      (type.startsWith("audio") && "goa-audio") ||
      (type.startsWith("image") && "goa-image") ||
      (type === "application/msword" && "goa-doc") ||
      "goa-file";

    return mimeTypeIcon;
  }

  function dispatch(action: "_delete" | "_cancel") {
    _rootEl.dispatchEvent(
      new CustomEvent(action, {
        composed: true,
      }),
    );
  }

  function formatFileSize(bytes: number): string {
    switch (true) {
      case bytes < 1024:
        return bytes + "B";
      case bytes < 1024 * 1024:
        return Math.round(bytes / 1024) + "KB";
      case bytes < Math.pow(1024, 3):
        return Math.round(bytes / Math.pow(1024, 2)) + "MB";
      default:
        return _translations.fileUploadCard.unavailable;
    }
  }
</script>

<div id="container" data-testid={testid}>
  <div
    data-testid="root"
    bind:this={_rootEl}
    class={`root ${_status}`}
    class:error
  >
    {#if _status === "uploaded"}
      <goa-icon
        class="fileicon"
        data-testid="icon"
        type={_fileIcon}
        fillcolor="#0070c4"
        size="xlarge"
      ></goa-icon>
    {:else}
      <goa-icon
        class="fileicon"
        data-testid="icon"
        type="goa-file"
        fillcolor="#dcdcdc"
        size="xlarge"
      ></goa-icon>
    {/if}
    <div class="details">
      <div class="filename" data-testid="filename">{filename}</div>
      {#if _status !== "error"}
        <div class="filesize" data-testid="filesize">
          {formatFileSize(size)}
        </div>
      {/if}
      {#if _status === "uploading"}
        <div class="progress" data-testid="progress">
          <progress value={progress} max="100"></progress>
          {Math.ceil(progress)}%
        </div>
      {:else if _status === "uploaded"}
        <div class="timestamp" data-testid="timestamp">
          {_translations.fileUploadCard.uploadedOn(new Date())}
        </div>
      {:else if _status === "error"}
        <div class="error-msg" data-testid="error">
          <goa-icon type="warning" size="small" theme="filled"></goa-icon>
          {error}
        </div>
      {/if}
    </div>

    <div class="actions" data-testid="actions">
      {#if _status === "uploading"}
        <goa-button
          type="tertiary"
          size="compact"
          arialabel={`${_translations.fileUploadCard.cancel} ${filename}`}
            on:click={() => dispatch("_cancel")}
          >{_translations.fileUploadCard.cancel}</goa-button
        >
      {:else if _status === "uploaded"}
        <goa-button
          type="tertiary"
          size="compact"
          on:click={() => dispatch("_delete")}
          arialabel={`${_translations.fileUploadCard.remove} ${filename}`}
            leadingicon="trash">{_translations.fileUploadCard.remove}</goa-button
        >
      {:else if _status === "error"}
        <goa-button
          type="tertiary"
          size="compact"
          on:click={() => dispatch("_delete")}
          arialabel={`${_translations.fileUploadCard.cancel} ${filename}`}
            variant="destructive"
          >{_translations.fileUploadCard.cancel}</goa-button
        >
      {/if}
    </div>
  </div>
</div>

<style>
  #container {
    container: self / inline-size;
  }

  .root {
    display: grid;
    padding: var(--goa-space-l);
    border: var(--goa-border-width-s) solid var(--goa-color-greyscale-200);
    border-radius: var(--goa-border-radius-m);
    margin: 0.5rem 0;
    gap: 1rem;
    align-items: center;
  }

  .details {
    grid-area: details;

    display: flex;
    flex-direction: column;
    overflow-x: hidden;
  }

  .actions {
    grid-area: action;
  }

  @container self (--not-mobile) {
    .root {
      grid-template-columns: 38px 1fr auto;
      grid-template-rows: auto;
      grid-template-areas: "icon details action";
    }

    .details {
      /* To match the design specs of 1.5rem "gap" on left side => 1rem gap + 0.5rem margin */
      margin-left: 0.5rem;
    }
  }

  @container self (--mobile) {
    .root {
      grid-template-columns: 38px auto;
      grid-template-rows: repeat(2, auto);
      grid-template-areas:
        "icon details"
        "action action";
    }

    .actions {
      display: flex;
      justify-content: center;
    }
  }

  .root.error {
    border: var(--goa-border-width-m) solid var(--goa-color-interactive-error);
  }

  .fileicon {
    grid-area: icon;
    align-self: center;
  }

  .filename {
    grid-area: filename;
    font-size: var(--goa-font-size-4);
    overflow-wrap: anywhere;
  }

  .error-msg {
    display: flex;
    align-items: flex-start;
    margin-top: 0.5rem;
    gap: var(--goa-space-2xs);
    color: var(--goa-color-interactive-error);
    font: var(--goa-typography-body-xs);
  }

  .timestamp,
  .filesize {
    color: var(--goa-color-greyscale-700);
    font: var(--goa-typography-body-s);
  }

  .progress {
    display: flex;
    align-items: center;
    font: var(--goa-typography-body-xs);
    gap: 0.5rem;
  }

  progress {
    flex: 1 1 auto;

    -webkit-appearance: none;
    appearance: none;
    height: 4px;
    border: none;
    border-radius: var(--goa-border-radius-m);
    background: var(--goa-color-greyscale-200);
    color: var(--goa-color-greyscale-700);
  }

  /* iOS tweaks */
  progress::-webkit-progress-value {
    background: var(--goa-color-interactive-default);
  }
  progress::-webkit-progress-bar {
    background: var(--goa-color-greyscale-200);
  }
  progress::-moz-progress-bar {
    background: var(--goa-color-interactive-default);
  }
</style>
