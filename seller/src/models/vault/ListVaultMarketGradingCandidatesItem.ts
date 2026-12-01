import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketGradingCandidatesItem {
  source: string;
  id: string;
  title?: string | null;
  imageUrl?: string | null;
  declaredValueCents?: number | null;
  eligible: boolean;
  reason?: string | null;
}

export function ListVaultMarketGradingCandidatesItemFromJSON(json: any): ListVaultMarketGradingCandidatesItem {
  return ListVaultMarketGradingCandidatesItemFromJSONTyped(json, false);
}

export function ListVaultMarketGradingCandidatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingCandidatesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
    'eligible': json['eligible'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function ListVaultMarketGradingCandidatesItemToJSON(value?: ListVaultMarketGradingCandidatesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'declaredValueCents': value.declaredValueCents,
    'eligible': value.eligible,
    'reason': value.reason,
  };
}

