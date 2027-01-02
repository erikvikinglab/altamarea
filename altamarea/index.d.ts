export type Livello = 'fermo' | 'quieto' | 'attivo' | 'urgente';
export type Forma = 'goccia' | 'riga' | 'scheda' | 'piano';
export interface VoceProps {
  id: string;
  nome: string;
  /** Quanto conta adesso. Fissa la forma massima, non quella ottenuta. */
  livello: Livello;
  /** Fino a 18 caratteri. */
  goccia: string;
  /** Fino a 40 caratteri. */
  riga: string;
  /** Titolo di scheda e piano, fino a 48 caratteri. */
  titolo: string;
  /** Fino a 120 caratteri. */
  testo?: string;
  /** Al massimo due; la prima è la principale. */
  azioni?: { id: string; testo: string }[];
  /** Coppie etichetta e valore: la voce diventa un Andamento. */
  serie?: [string, number][];
  unita?: string;
  /** Coppie testo e dettaglio: la voce diventa un Elenco. */
  elenco?: [string, string][];
  /** 1 o 2, usata solo quando lo schermo è largo. */
  colonna?: number;
}
export interface Esito { forme: Record<string, Forma>; usate: number; respiro: number; oltre: string[] }
export interface SchermoProps {
  voci: VoceProps[];
  colonne?: 1 | 2;
  mostraBilancio?: boolean;
  suAzione?(voce: string, azione: string): void;
  suOltre?(ids: string[]): void;
  suCambio?(esiti: Esito[]): void;
}
export function alloca(voci: VoceProps[], opzioni?: { fuoco?: string | null }): Esito;
export function verifica(voci: VoceProps[]): string[];
export function voce(v: VoceProps, forma?: Forma): string;
export function bilancio(voci: VoceProps[], esito: Esito): string;
export function Schermo(el: HTMLElement, props: SchermoProps): {
  aggiorna(voci: VoceProps[], opzioni?: { subito?: boolean }): void;
  libera(): void;
  distruggi(): void;
};

/** Lingua dei testi scritti dai componenti, letta da <html lang> a ogni uso: vuota o it dà l’italiano, ogni altra l’inglese. */
export function lingua(): 'it' | 'en';
/** Sceglie il testo nella lingua della pagina. */
export function T<X>(it: X, en: X): X;
/** 'it-IT' o 'en-GB', per numeri e date. */
export function loc(): string;
/** '180 €' in italiano, '€180' in inglese; le altre unità restano dopo il numero. */
export function conUnita(numero: number | string, unita?: string): string;

/** Attiva i componenti standard dentro la radice. Si può richiamare più volte. */
export function avvia(radice?: ParentNode): void;
export const ICONE: NomeIcona[];
/** Accetta anche il nome originale di Lucide. */
export function icona(nome: NomeIcona, testo?: string): string;
/** Cerca in inglese e in italiano: 'trash', 'cestino', 'elimina'. */
export function cercaIcone(testo: string): NomeIcona[];
export const GRUPPI_ICONE: { id: string; nome: string; name: string; icone: NomeIcona[]; parole: string[]; words: string[] }[];
/** Il disegno completo, da salvare o incollare. */
export function svgIcona(nome: NomeIcona): string;
export interface PagineProps { pagina?: number; totale?: number; suCambio?(pagina: number): void }
export interface PercorsoProps { livelli: string[]; suScelta?(livello: number, nome: string): void }
export function Percorso(el: HTMLElement, props: PercorsoProps): { scendi(nome: string): void; torna(livello: number): void; readonly livelli: string[] };
export function Pagine(el: HTMLElement, props: PagineProps): { vai(pagina: number): void };
export interface RicercaProps { etichetta?: string; segnaposto?: string; opzioni: string[]; suScelta?(opzione: string): void }
export function Ricerca(el: HTMLElement, props: RicercaProps): void;
export interface DataProps { /** AAAA-MM-GG */ valore?: string; min?: string; max?: string; etichetta?: string; suCambio?(data: string): void }
export function Data(el: HTMLElement, props: DataProps): { readonly valore: string };

export type TipoCampo = 'testo' | 'telefono' | 'email' | 'utente' | 'password' | 'ricerca' | 'indirizzo' | 'cap' | 'sito' | 'carta' | 'iban' | 'fiscale' | 'iva' | 'data' | 'ora' | 'importo' | 'percentuale' | 'misura' | 'peso' | 'numero';
export interface CampoProps {
  etichetta: string; tipo?: TipoCampo; nome?: string; valore?: string; segnaposto?: string; aiuto?: string; icona?: string;
  /** Prefisso internazionale senza +, per il telefono. Predefinito 39. */ prefisso?: string;
  /** Una unità, o più di una per farla scegliere. */ unita?: string | string[];
  /** Minimo e massimo per i numeri; per la password min è la lunghezza. */ min?: number; max?: number;
  auto?: string; facoltativo?: boolean; disattivato?: boolean; soloLettura?: boolean;
  /** Messaggio se vuoto. */ vuoto?: string;
  /** Mostra subito l’esito. */ valida?: boolean;
  /** Controllo aggiuntivo: restituisce il messaggio di errore o niente. */ controlla?(valore: string): string | undefined;
}
export interface CampoApi { input: HTMLInputElement; valida(): boolean; errore(messaggio: string): void; readonly valore: string | number; readonly unita?: string }
/** Emette l’evento marea-campo con { valore, corretto }. */
export function Campo(el: HTMLElement, props: CampoProps): CampoApi;
/** Mostra gli errori e porta al primo campo da correggere. */
export function validaModulo(contenitore: Element): boolean;
/* nomi delle icone */
export type NomeIcona =
  /* Navigazione */ | 'home' | 'menu' | 'more' | 'more-vertical' | 'arrow-left' | 'arrow-right' | 'arrow-up' | 'arrow-down' | 'arrow-up-right' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevron-down' | 'chevrons-left' | 'chevrons-right' | 'chevrons-up-down' | 'external-link' | 'login' | 'logout' | 'compass'
  /* Azioni */ | 'plus' | 'minus' | 'close' | 'check' | 'search' | 'edit' | 'trash' | 'copy' | 'paste' | 'cut' | 'save' | 'undo' | 'redo' | 'refresh' | 'restore' | 'rotate' | 'upload' | 'download' | 'share' | 'send' | 'link' | 'unlink' | 'pin' | 'unpin' | 'move' | 'drag' | 'expand' | 'collapse' | 'zoom-in' | 'zoom-out' | 'power' | 'pointer'
  /* Stato e avvisi */ | 'info' | 'help' | 'alert' | 'warning' | 'success' | 'failure' | 'blocked' | 'pending' | 'loading' | 'bell' | 'bell-off' | 'bell-new' | 'star' | 'heart' | 'bookmark' | 'flag' | 'thumbs-up' | 'thumbs-down' | 'award' | 'trophy' | 'sparkles' | 'bolt' | 'target'
  /* Tempo e calendario */ | 'calendar' | 'calendar-days' | 'calendar-plus' | 'calendar-check' | 'calendar-off' | 'calendar-clock' | 'clock' | 'alarm' | 'timer' | 'hourglass' | 'history' | 'repeat' | 'watch'
  /* Comunicazione */ | 'phone' | 'phone-call' | 'phone-incoming' | 'phone-outgoing' | 'phone-missed' | 'phone-off' | 'mail' | 'mail-open' | 'inbox' | 'mention' | 'message' | 'message-new' | 'chat' | 'reply' | 'forward' | 'megaphone' | 'newspaper' | 'languages' | 'rss' | 'headset'
  /* Persone */ | 'user' | 'users' | 'user-plus' | 'user-minus' | 'user-check' | 'user-remove' | 'user-settings' | 'user-search' | 'account' | 'id-card' | 'contact' | 'handshake' | 'baby' | 'accessibility' | 'smile' | 'neutral' | 'frown'
  /* Sicurezza */ | 'lock' | 'unlock' | 'key' | 'shield' | 'shield-check' | 'shield-alert' | 'eye' | 'eye-off' | 'fingerprint' | 'face-scan' | 'siren' | 'cctv'
  /* File e documenti */ | 'file' | 'file-text' | 'file-plus' | 'file-check' | 'file-remove' | 'file-search' | 'spreadsheet' | 'file-image' | 'files' | 'folder' | 'folder-open' | 'folder-plus' | 'archive' | 'attachment' | 'clipboard' | 'checklist' | 'task-done' | 'note' | 'notebook' | 'book' | 'book-open' | 'library' | 'printer' | 'signature' | 'stamp' | 'scan' | 'qr-code' | 'barcode'
  /* Testo e disegno */ | 'text' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'align-left' | 'align-center' | 'align-right' | 'list' | 'list-ordered' | 'list-check' | 'quote' | 'highlighter' | 'eraser' | 'brush' | 'palette' | 'color-picker' | 'crop' | 'layers' | 'shapes' | 'magic-wand' | 'spell-check'
  /* Viste e filtri */ | 'grid' | 'dashboard' | 'list-view' | 'kanban' | 'table' | 'columns' | 'rows' | 'sidebar' | 'filter-list' | 'filter' | 'sort' | 'sort-ascending' | 'sort-descending' | 'settings' | 'controls' | 'toggle' | 'fullscreen' | 'window'
  /* Dati e misure */ | 'chart-bar' | 'chart-line' | 'chart-pie' | 'chart-area' | 'trend-up' | 'trend-down' | 'activity' | 'gauge' | 'calculator' | 'percent' | 'hash' | 'sum' | 'ruler' | 'weight' | 'scale' | 'thermometer' | 'database'
  /* Denaro */ | 'cash' | 'coins' | 'euro' | 'dollar' | 'credit-card' | 'wallet' | 'bank' | 'receipt' | 'invoice' | 'savings' | 'discount' | 'donate'
  /* Negozio e consegne */ | 'cart' | 'bag' | 'basket' | 'store' | 'tag' | 'tags' | 'gift' | 'ticket' | 'package' | 'package-open' | 'package-check' | 'package-search' | 'delivery' | 'warehouse' | 'stock'
  /* Luoghi e viaggi */ | 'map-pin' | 'map' | 'locate' | 'navigation' | 'route' | 'signpost' | 'globe' | 'company' | 'building' | 'factory' | 'hospital' | 'school' | 'hotel' | 'luggage' | 'tent' | 'bed'
  /* Mezzi */ | 'bike' | 'car' | 'taxi' | 'bus' | 'train' | 'tram' | 'plane' | 'ship' | 'parking' | 'fuel' | 'walking' | 'ambulance'
  /* Lavoro e attrezzi */ | 'wrench' | 'hammer' | 'drill' | 'tools' | 'nut' | 'cog' | 'construction' | 'helmet' | 'paint' | 'briefcase' | 'presentation' | 'graduation' | 'idea' | 'puzzle' | 'rocket' | 'workflow' | 'sitemap' | 'legal' | 'lab'
  /* Dispositivi e tecnica */ | 'smartphone' | 'tablet' | 'laptop' | 'monitor' | 'tv' | 'keyboard' | 'mouse' | 'camera' | 'battery' | 'battery-low' | 'battery-charging' | 'plug' | 'wifi' | 'wifi-off' | 'bluetooth' | 'signal' | 'server' | 'cloud' | 'cloud-upload' | 'cloud-off' | 'code' | 'terminal' | 'bug' | 'bot' | 'processor'
  /* Immagini e suono */ | 'image' | 'images' | 'video' | 'video-off' | 'film' | 'play' | 'pause' | 'stop' | 'skip-back' | 'skip-forward' | 'volume' | 'mute' | 'microphone' | 'microphone-off' | 'music' | 'headphones'
  /* Salute */ | 'stethoscope' | 'medicine' | 'syringe' | 'heart-rate' | 'bandage' | 'first-aid' | 'fitness' | 'glasses'
  /* Casa e cibo */ | 'restaurant' | 'coffee' | 'pizza' | 'wine' | 'beer' | 'apple' | 'cake' | 'cooking' | 'sofa' | 'lamp' | 'bath' | 'laundry' | 'door' | 'clothing' | 'game' | 'ball'
  /* Natura e meteo */ | 'sun' | 'moon' | 'rain' | 'snow' | 'storm' | 'partly-cloudy' | 'wind' | 'umbrella' | 'droplet' | 'waves' | 'flame' | 'leaf' | 'tree' | 'flower' | 'mountain' | 'recycle' | 'dog' | 'cat' | 'paw';
