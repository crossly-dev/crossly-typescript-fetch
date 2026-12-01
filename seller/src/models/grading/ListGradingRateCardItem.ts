import { exists, mapValues } from '../../runtime.ts';
export interface ListGradingRateCardItem {
  graderSlug: string;
  graderName: string;
  tierSlug: string;
  tierName: string;
  priceCents?: number | null;
  minCards: number;
  maxDeclaredCents?: number | null;
  source?: string | null;
}

export function ListGradingRateCardItemFromJSON(json: any): ListGradingRateCardItem {
  return ListGradingRateCardItemFromJSONTyped(json, false);
}

export function ListGradingRateCardItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGradingRateCardItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'tierSlug': json['tierSlug'],
    'tierName': json['tierName'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'minCards': json['minCards'],
    'maxDeclaredCents': !exists(json, 'maxDeclaredCents') ? undefined : json['maxDeclaredCents'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function ListGradingRateCardItemToJSON(value?: ListGradingRateCardItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'tierSlug': value.tierSlug,
    'tierName': value.tierName,
    'priceCents': value.priceCents,
    'minCards': value.minCards,
    'maxDeclaredCents': value.maxDeclaredCents,
    'source': value.source,
  };
}

