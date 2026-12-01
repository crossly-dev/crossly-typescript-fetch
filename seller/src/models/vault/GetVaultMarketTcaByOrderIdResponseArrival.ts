import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTcaByOrderIdResponseArrival {
  markCents?: number | null;
  markQuality?: string | null;
  source: string;
  bidCents?: number | null;
  askCents?: number | null;
  midCents?: number | null;
}

export function GetVaultMarketTcaByOrderIdResponseArrivalFromJSON(json: any): GetVaultMarketTcaByOrderIdResponseArrival {
  return GetVaultMarketTcaByOrderIdResponseArrivalFromJSONTyped(json, false);
}

export function GetVaultMarketTcaByOrderIdResponseArrivalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaByOrderIdResponseArrival {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': !exists(json, 'markQuality') ? undefined : json['markQuality'],
    'source': json['source'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
    'askCents': !exists(json, 'askCents') ? undefined : json['askCents'],
    'midCents': !exists(json, 'midCents') ? undefined : json['midCents'],
  };
}

export function GetVaultMarketTcaByOrderIdResponseArrivalToJSON(value?: GetVaultMarketTcaByOrderIdResponseArrival | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'source': value.source,
    'bidCents': value.bidCents,
    'askCents': value.askCents,
    'midCents': value.midCents,
  };
}

