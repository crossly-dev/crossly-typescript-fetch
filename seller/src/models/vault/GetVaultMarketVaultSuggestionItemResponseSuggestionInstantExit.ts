import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit {
  available: boolean;
  priceCents?: number | null;
  shareOfMarkBps?: number | null;
  reason?: string | null;
  line: string;
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit {
  return GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSONTyped(json, false);
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'shareOfMarkBps': !exists(json, 'shareOfMarkBps') ? undefined : json['shareOfMarkBps'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'line': json['line'],
  };
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'priceCents': value.priceCents,
    'shareOfMarkBps': value.shareOfMarkBps,
    'reason': value.reason,
    'line': value.line,
  };
}

