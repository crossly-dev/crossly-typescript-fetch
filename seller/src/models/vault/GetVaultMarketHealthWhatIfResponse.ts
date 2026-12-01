import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthWhatIfResponse {
  bookKey: string;
  title: string;
  category: string;
  units: number;
  markCents?: number | null;
  quality: GetVaultMarketHealthWhatIfResponseQualityEnum;
  moveBps: number;
  priced: boolean;
  itemBeforeCents: number;
  itemAfterCents: number;
  changeCents: number;
  vaultBeforeCents: number;
  vaultAfterCents: number;
  vaultChangeBps: number;
  shareBeforeBps: number;
  shareAfterBps: number;
  categoryShareBeforeBps: number;
  categoryShareAfterBps: number;
  hhiBefore: number;
  hhiAfter: number;
  note: string;
}

export enum GetVaultMarketHealthWhatIfResponseQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketHealthWhatIfResponseFromJSON(json: any): GetVaultMarketHealthWhatIfResponse {
  return GetVaultMarketHealthWhatIfResponseFromJSONTyped(json, false);
}

export function GetVaultMarketHealthWhatIfResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthWhatIfResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'title': json['title'],
    'category': json['category'],
    'units': json['units'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'quality': json['quality'],
    'moveBps': json['moveBps'],
    'priced': json['priced'],
    'itemBeforeCents': json['itemBeforeCents'],
    'itemAfterCents': json['itemAfterCents'],
    'changeCents': json['changeCents'],
    'vaultBeforeCents': json['vaultBeforeCents'],
    'vaultAfterCents': json['vaultAfterCents'],
    'vaultChangeBps': json['vaultChangeBps'],
    'shareBeforeBps': json['shareBeforeBps'],
    'shareAfterBps': json['shareAfterBps'],
    'categoryShareBeforeBps': json['categoryShareBeforeBps'],
    'categoryShareAfterBps': json['categoryShareAfterBps'],
    'hhiBefore': json['hhiBefore'],
    'hhiAfter': json['hhiAfter'],
    'note': json['note'],
  };
}

export function GetVaultMarketHealthWhatIfResponseToJSON(value?: GetVaultMarketHealthWhatIfResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'title': value.title,
    'category': value.category,
    'units': value.units,
    'markCents': value.markCents,
    'quality': value.quality,
    'moveBps': value.moveBps,
    'priced': value.priced,
    'itemBeforeCents': value.itemBeforeCents,
    'itemAfterCents': value.itemAfterCents,
    'changeCents': value.changeCents,
    'vaultBeforeCents': value.vaultBeforeCents,
    'vaultAfterCents': value.vaultAfterCents,
    'vaultChangeBps': value.vaultChangeBps,
    'shareBeforeBps': value.shareBeforeBps,
    'shareAfterBps': value.shareAfterBps,
    'categoryShareBeforeBps': value.categoryShareBeforeBps,
    'categoryShareAfterBps': value.categoryShareAfterBps,
    'hhiBefore': value.hhiBefore,
    'hhiAfter': value.hhiAfter,
    'note': value.note,
  };
}

