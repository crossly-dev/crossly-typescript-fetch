import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketBullionKeyResponseBooks {
  bookKey: string;
  variantId: string;
  condition: string;
  gradeKey?: string | null;
  name?: string | null;
  label?: string | null;
  vaultUnits: number;
  bestBidCents?: number | null;
  bestAskCents?: number | null;
  /**
   * The book's mark: built from the order book only (spot never sets it).
   */
  markCents?: number | null;
  markQuality: string;
}

export function GetVaultMarketBullionKeyResponseBooksFromJSON(json: any): GetVaultMarketBullionKeyResponseBooks {
  return GetVaultMarketBullionKeyResponseBooksFromJSONTyped(json, false);
}

export function GetVaultMarketBullionKeyResponseBooksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionKeyResponseBooks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'variantId': json['variantId'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'vaultUnits': json['vaultUnits'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'bestAskCents': !exists(json, 'bestAskCents') ? undefined : json['bestAskCents'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
  };
}

export function GetVaultMarketBullionKeyResponseBooksToJSON(value?: GetVaultMarketBullionKeyResponseBooks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'variantId': value.variantId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'name': value.name,
    'label': value.label,
    'vaultUnits': value.vaultUnits,
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
  };
}

