import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseSmileFitted {
  strikeCents: number;
  iv?: number | null;
}

export function GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseSmileFitted {
  return GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseSmileFitted {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'strikeCents': json['strikeCents'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseSmileFittedToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseSmileFitted | null): any {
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

