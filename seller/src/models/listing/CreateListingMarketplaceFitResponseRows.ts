import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingMarketplaceFitResponseRows {
  platform: string;
  /**
   * What the item would list at there, in cents: its per-platform override, else the price rules' result.
   */
  listPriceCents?: number | null;
  /**
   * The marketplace's cut of that price, in cents.
   */
  feeCents?: number | null;
  /**
   * listPrice − fee, in cents (the shipping charge is assumed to cover the label).
   */
  estNetCents?: number | null;
  /**
   * Where the fee came from: the marketplace's published fee table, the seller's own take rate there, or the flat rate.
   */
  feeSource?: CreateListingMarketplaceFitResponseRowsFeeSourceEnum;
  /**
   * The seller's median days from listing to sale there (segment figures, else overall).
   */
  medianDaysToSell?: number | null;
  /**
   * Share of items listed there that sold within 30 days (segment, else overall). 0–1.
   */
  sellThrough?: number | null;
  /**
   * Completed sales behind the days-to-sell figure.
   */
  sampleSize: number;
  /**
   * True when the segment was too thin there and the store's overall figures (or none) were used.
   */
  estimated: boolean;
  /**
   * 0–1, higher is better; null when there is nothing to score.
   */
  score?: number | null;
  recommended: boolean;
  /**
   * Why it ranks where it does, in the seller's words.
   */
  reason: string;
}

export enum CreateListingMarketplaceFitResponseRowsFeeSourceEnum {
  Flat = 'flat',
  Schedule = 'schedule',
  History = 'history'
}

export function CreateListingMarketplaceFitResponseRowsFromJSON(json: any): CreateListingMarketplaceFitResponseRows {
  return CreateListingMarketplaceFitResponseRowsFromJSONTyped(json, false);
}

export function CreateListingMarketplaceFitResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMarketplaceFitResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'listPriceCents': !exists(json, 'listPriceCents') ? undefined : json['listPriceCents'],
    'feeCents': !exists(json, 'feeCents') ? undefined : json['feeCents'],
    'estNetCents': !exists(json, 'estNetCents') ? undefined : json['estNetCents'],
    'feeSource': !exists(json, 'feeSource') ? undefined : json['feeSource'],
    'medianDaysToSell': !exists(json, 'medianDaysToSell') ? undefined : json['medianDaysToSell'],
    'sellThrough': !exists(json, 'sellThrough') ? undefined : json['sellThrough'],
    'sampleSize': json['sampleSize'],
    'estimated': json['estimated'],
    'score': !exists(json, 'score') ? undefined : json['score'],
    'recommended': json['recommended'],
    'reason': json['reason'],
  };
}

export function CreateListingMarketplaceFitResponseRowsToJSON(value?: CreateListingMarketplaceFitResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'listPriceCents': value.listPriceCents,
    'feeCents': value.feeCents,
    'estNetCents': value.estNetCents,
    'feeSource': value.feeSource,
    'medianDaysToSell': value.medianDaysToSell,
    'sellThrough': value.sellThrough,
    'sampleSize': value.sampleSize,
    'estimated': value.estimated,
    'score': value.score,
    'recommended': value.recommended,
    'reason': value.reason,
  };
}

