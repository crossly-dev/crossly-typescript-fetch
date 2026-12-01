import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketBullionItem {
  id: string;
  name: string;
  path: string;
  imageUrl?: string | null;
  thumbUrl?: string | null;
  brand?: string | null;
  model?: string | null;
  metal: ListMarketBullionItemMetalEnum;
  form: ListMarketBullionItemFormEnum;
  size: ListMarketBullionItemSizeEnum;
  fineTroyOz: number;
  /**
   * Lowest open ask in any condition; null = nobody is selling it yet.
   */
  lowestAskCents?: number | null;
  lastSaleCents?: number | null;
  meltCents?: number | null;
  premiumCents?: number | null;
  premiumPct?: number | null;
  pricePerOzCents?: number | null;
  popularity: number;
}

export enum ListMarketBullionItemMetalEnum {
  Gold = 'gold',
  Silver = 'silver',
  Platinum = 'platinum',
  Palladium = 'palladium'
}/**
*/
export enum ListMarketBullionItemFormEnum {
  BullionCoin = 'bullion_coin',
  Bar = 'bar',
  Round = 'round'
}/**
*/
export enum ListMarketBullionItemSizeEnum {
  Quarter = 'quarter',
  Fractional = 'fractional',
  Half = 'half',
  One = 'one',
  TwoFive = 'two-five',
  Ten = 'ten',
  Kilo = 'kilo',
  Large = 'large'
}

export function ListMarketBullionItemFromJSON(json: any): ListMarketBullionItem {
  return ListMarketBullionItemFromJSONTyped(json, false);
}

export function ListMarketBullionItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketBullionItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'path': json['path'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'metal': json['metal'],
    'form': json['form'],
    'size': json['size'],
    'fineTroyOz': json['fineTroyOz'],
    'lowestAskCents': !exists(json, 'lowestAskCents') ? undefined : json['lowestAskCents'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'meltCents': !exists(json, 'meltCents') ? undefined : json['meltCents'],
    'premiumCents': !exists(json, 'premiumCents') ? undefined : json['premiumCents'],
    'premiumPct': !exists(json, 'premiumPct') ? undefined : json['premiumPct'],
    'pricePerOzCents': !exists(json, 'pricePerOzCents') ? undefined : json['pricePerOzCents'],
    'popularity': json['popularity'],
  };
}

export function ListMarketBullionItemToJSON(value?: ListMarketBullionItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'path': value.path,
    'imageUrl': value.imageUrl,
    'thumbUrl': value.thumbUrl,
    'brand': value.brand,
    'model': value.model,
    'metal': value.metal,
    'form': value.form,
    'size': value.size,
    'fineTroyOz': value.fineTroyOz,
    'lowestAskCents': value.lowestAskCents,
    'lastSaleCents': value.lastSaleCents,
    'meltCents': value.meltCents,
    'premiumCents': value.premiumCents,
    'premiumPct': value.premiumPct,
    'pricePerOzCents': value.pricePerOzCents,
    'popularity': value.popularity,
  };
}

