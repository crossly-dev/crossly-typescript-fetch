import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseSmileByStrike {
  strikeCents: number;
  callOiMilli: number;
  putOiMilli: number;
  callVolume1dMilli: number;
  putVolume1dMilli: number;
  callVolume30dMilli: number;
  putVolume30dMilli: number;
  iv?: number | null;
}

export function GetVaultMarketOptionAnalyticResponseSmileByStrikeFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSmileByStrike {
  return GetVaultMarketOptionAnalyticResponseSmileByStrikeFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseSmileByStrikeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSmileByStrike {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'strikeCents': json['strikeCents'],
    'callOiMilli': json['callOiMilli'],
    'putOiMilli': json['putOiMilli'],
    'callVolume1dMilli': json['callVolume1dMilli'],
    'putVolume1dMilli': json['putVolume1dMilli'],
    'callVolume30dMilli': json['callVolume30dMilli'],
    'putVolume30dMilli': json['putVolume30dMilli'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
  };
}

export function GetVaultMarketOptionAnalyticResponseSmileByStrikeToJSON(value?: GetVaultMarketOptionAnalyticResponseSmileByStrike | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'strikeCents': value.strikeCents,
    'callOiMilli': value.callOiMilli,
    'putOiMilli': value.putOiMilli,
    'callVolume1dMilli': value.callVolume1dMilli,
    'putVolume1dMilli': value.putVolume1dMilli,
    'callVolume30dMilli': value.callVolume30dMilli,
    'putVolume30dMilli': value.putVolume30dMilli,
    'iv': value.iv,
  };
}

