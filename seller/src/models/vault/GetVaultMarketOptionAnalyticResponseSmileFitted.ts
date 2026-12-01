import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseSmileFitted {
  strikeCents: number;
  iv?: number | null;
}

export function GetVaultMarketOptionAnalyticResponseSmileFittedFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSmileFitted {
  return GetVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSmileFitted {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'strikeCents': json['strikeCents'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
  };
}

export function GetVaultMarketOptionAnalyticResponseSmileFittedToJSON(value?: GetVaultMarketOptionAnalyticResponseSmileFitted | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'strikeCents': value.strikeCents,
    'iv': value.iv,
  };
}

