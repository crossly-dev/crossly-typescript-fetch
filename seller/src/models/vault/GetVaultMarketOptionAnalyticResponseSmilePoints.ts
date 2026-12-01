import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseSmilePoints {
  strikeCents: number;
  iv: number;
  /**
   * What the vol came from: the book's mid, the last trade, or the published daily price.
   */
  source?: string | null;
}

export function GetVaultMarketOptionAnalyticResponseSmilePointsFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSmilePoints {
  return GetVaultMarketOptionAnalyticResponseSmilePointsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseSmilePointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSmilePoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'strikeCents': json['strikeCents'],
    'iv': json['iv'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function GetVaultMarketOptionAnalyticResponseSmilePointsToJSON(value?: GetVaultMarketOptionAnalyticResponseSmilePoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'strikeCents': value.strikeCents,
    'iv': value.iv,
    'source': value.source,
  };
}

