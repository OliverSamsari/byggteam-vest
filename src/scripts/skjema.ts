// Felles skjemalogikk for befaring og jobb. Alt her er forbedringer:
// uten JavaScript sendes skjemaene som vanlige HTML-skjema.

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const MANGLER: Record<string, string> = {
  navn: 'Skriv inn navnet ditt.',
  telefon: 'Skriv inn et telefonnummer, så vi kan ringe deg.',
  beskrivelse: 'Skriv noen ord om jobben.',
  sted: 'Skriv hvor bygget eller tomten ligger.',
};

const MB = 1024 * 1024;
const fmtMb = (bytes: number) => `${(bytes / MB).toFixed(1).replace('.', ',')} MB`;

function errorEl(field: Field): HTMLElement | null {
  const group = field.closest<HTMLElement>('[role="radiogroup"]');
  const ids = (group ?? field).getAttribute('aria-describedby')?.split(/\s+/) ?? [];
  const id = ids.find((i) => i.endsWith('-error'));
  return id ? document.getElementById(id) : null;
}

function melding(field: Field): string {
  const v = field.validity;
  if (v.customError) return field.validationMessage;
  if (v.valueMissing) {
    if (field.type === 'radio') return 'Velg ett av alternativene.';
    return MANGLER[field.id] ?? 'Dette feltet må fylles ut.';
  }
  if (v.typeMismatch && field.type === 'email') return 'E-postadressen ser ikke riktig ut. Sjekk at den har @ og et domene.';
  if (v.tooLong) return 'Teksten er for lang.';
  if (field.type === 'tel' && field.value && field.value.replace(/\D/g, '').length < 8)
    return 'Telefonnummeret må ha minst åtte sifre.';
  return '';
}

function validate(field: Field): boolean {
  const msg = melding(field);
  const out = errorEl(field);
  if (out) out.textContent = msg;
  const group = field.type === 'radio' ? field.form?.querySelectorAll<HTMLInputElement>(`input[name="${field.name}"]`) : null;
  for (const el of group ?? [field]) {
    if (msg) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  }
  return !msg;
}

/** Validerer alle felt i et område. Flytter fokus til første feil. */
function validateScope(scope: Element): boolean {
  const seen = new Set<string>();
  let first: Field | null = null;
  for (const field of scope.querySelectorAll<Field>('input, textarea, select')) {
    if (field.type === 'hidden' || field.closest('.hp')) continue;
    if (field.type === 'radio') {
      if (seen.has(field.name)) continue;
      seen.add(field.name);
    }
    if (!validate(field) && !first) first = field;
  }
  first?.focus();
  return !first;
}

function setupFiles(form: HTMLFormElement) {
  for (const input of form.querySelectorAll<HTMLInputElement>('input[type="file"]')) {
    const list = form.querySelector<HTMLElement>(`[data-file-list="${input.id}"]`);
    const maxFiles = Number(input.dataset.maxFiles ?? 1);
    const maxMb = Number(input.dataset.maxMb ?? 8);
    const maxTotalMb = Number(input.dataset.maxTotalMb ?? maxMb * maxFiles);

    input.addEventListener('change', () => {
      const files = [...(input.files ?? [])];
      const total = files.reduce((sum, f) => sum + f.size, 0);
      const forStor = files.find((f) => f.size > maxMb * MB);
      let msg = '';
      if (files.length > maxFiles) msg = `Du kan legge ved opptil ${maxFiles} ${maxFiles === 1 ? 'fil' : 'filer'}. Velg færre.`;
      else if (forStor) msg = `«${forStor.name}» er ${fmtMb(forStor.size)}. Hver fil kan være opptil ${maxMb} MB.`;
      else if (total > maxTotalMb * MB) msg = `Filene er ${fmtMb(total)} til sammen. Grensen er ${maxTotalMb} MB. Velg færre.`;
      input.setCustomValidity(msg);
      validate(input);
      if (list) {
        list.replaceChildren(
          ...files.map((f) => {
            const li = document.createElement('li');
            const name = document.createElement('span');
            const size = document.createElement('span');
            name.textContent = f.name;
            size.textContent = fmtMb(f.size);
            li.append(name, size);
            return li;
          }),
        );
      }
    });
  }
}

function setupCounters(form: HTMLFormElement) {
  for (const out of form.querySelectorAll<HTMLElement>('[data-count-for]')) {
    const field = form.querySelector<HTMLTextAreaElement>(`#${out.dataset.countFor}`);
    if (!field || field.maxLength < 0) continue;
    const update = () => (out.textContent = `${field.value.length} av ${field.maxLength} tegn`);
    field.addEventListener('input', update);
    update();
  }
}

function setupSteps(form: HTMLFormElement): { last: () => boolean; next: () => void } {
  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-step]')];
  const prev = form.querySelector<HTMLButtonElement>('[data-prev]');
  const next = form.querySelector<HTMLButtonElement>('[data-next]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const progress = form.querySelector<HTMLElement>('[data-progress]');
  if (steps.length < 2 || !prev || !next || !submit) return { last: () => true, next: () => {} };

  let current = 0;
  form.classList.add('is-stepped');
  if (progress) progress.hidden = false;

  const show = (index: number, focus = true) => {
    current = index;
    steps.forEach((step, i) => (step.hidden = i !== index));
    prev.hidden = index === 0;
    next.hidden = index === steps.length - 1;
    submit.hidden = index !== steps.length - 1;
    progress?.querySelectorAll('li').forEach((li, i) => {
      li.dataset.state = i < index ? 'done' : i === index ? 'current' : '';
    });
    if (focus) {
      const legend = steps[index].querySelector<HTMLElement>('legend');
      if (legend) {
        legend.tabIndex = -1;
        legend.focus();
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };

  const goNext = () => {
    if (validateScope(steps[current])) show(Math.min(current + 1, steps.length - 1));
  };
  next.addEventListener('click', goNext);
  prev.addEventListener('click', () => show(Math.max(current - 1, 0)));
  show(0, false);

  return { last: () => current === steps.length - 1, next: goNext };
}

/** Skalerer store mobilbilder ned før sending. Feiler det, sendes originalen. */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 1.5 * MB) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

function mailtoHref(form: HTMLFormElement): string {
  const lines: string[] = [];
  const data = new FormData(form);
  for (const [key, value] of data) {
    if (typeof value !== 'string' || !value.trim() || key.startsWith('_') || key === 'nettside') continue;
    lines.push(`${key}: ${value.trim()}`);
  }
  const subject = form.dataset.form === 'jobb' ? 'Jobb hos Byggteam Vest' : 'Forespørsel om befaring';
  return `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n\n'))}`;
}

function setup(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const endpoint = form.dataset.endpoint ?? '';
  const say = (text: string, kind = '') => {
    if (status) {
      status.textContent = text;
      status.dataset.kind = kind;
    }
  };

  setupFiles(form);
  setupCounters(form);
  const steps = setupSteps(form);

  // Forhåndsvalg fra lenker som /befaring?type=tak
  const type = new URLSearchParams(location.search).get('type');
  if (type) {
    const radio = form.querySelector<HTMLInputElement>(`input[type="radio"][data-type="${CSS.escape(type)}"]`);
    if (radio) radio.checked = true;
  }

  // Feil vises når man forlater et felt, og fjernes så snart feltet er rettet
  form.addEventListener('focusout', (event) => {
    const field = event.target as Field;
    if (field.matches?.('input:not([type="radio"], [type="file"], [type="hidden"]), textarea, select') && field.value) validate(field);
  });
  form.addEventListener('input', (event) => {
    const field = event.target as Field;
    if (field.getAttribute?.('aria-invalid') === 'true') validate(field);
  });
  form.addEventListener('change', (event) => {
    const field = event.target as Field;
    if (field.type === 'radio') validate(field);
  });

  form.addEventListener('submit', async (event) => {
    // Enter i et tekstfelt midt i stegene går til neste steg
    if (!steps.last()) {
      event.preventDefault();
      steps.next();
      return;
    }
    if (!validateScope(form)) {
      event.preventDefault();
      return;
    }

    if (!endpoint) {
      event.preventDefault();
      location.href = mailtoHref(form);
      say('E-postprogrammet ditt åpnes nå. Send e-posten derfra, så har vi fått forespørselen.');
      return;
    }

    event.preventDefault();
    const honning = form.querySelector<HTMLInputElement>('input[name="nettside"]');
    if (honning?.value) {
      location.assign(form.dataset.success ?? '/');
      return;
    }

    const label = submit?.textContent ?? '';
    if (submit) {
      submit.disabled = true;
      submit.textContent = 'Sender …';
    }
    say('');
    try {
      const data = new FormData();
      for (const [key, value] of new FormData(form)) {
        if (value instanceof File) {
          if (value.size > 0) data.append(key, await shrink(value));
        } else data.append(key, value);
      }
      const response = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      location.assign(form.dataset.success ?? '/');
    } catch {
      say(`Skjemaet ble ikke sendt. Prøv en gang til, eller ring ${form.dataset.phone}.`, 'error');
      if (submit) {
        submit.disabled = false;
        submit.textContent = label;
      }
    }
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
  if (!form.dataset.ready) {
    form.dataset.ready = 'true';
    setup(form);
  }
}
