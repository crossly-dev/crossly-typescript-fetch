import { exists, mapValues } from '../../runtime.ts';
/**
 * Rarible takes its own signed order (POST /api/shop/web3/rarible/draft, then /listings).
 */
export interface GetWeb3CrosslistQuoteResponseRarible {
  available: boolean;
  reason?: string | null;
  protocolFeeBps?: number | null;
}

export function GetWeb3CrosslistQuoteResponseRaribleFromJSON(json: any): GetWeb3CrosslistQuoteResponseRarible {
  return GetWeb3CrosslistQuoteResponseRaribleFromJSONTyped(json, false);
}

export function GetWeb3CrosslistQuoteResponseRaribleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseRarible {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'protocolFeeBps': !exists(json, 'protocolFeeBps') ? undefined : json['protocolFeeBps'],
  };
}

export function GetWeb3CrosslistQuoteResponseRaribleToJSON(value?: GetWeb3CrosslistQuoteResponseRarible | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'protocolFeeBps': value.protocolFeeBps,
  };
}

