import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionPositionResponsePositionsGreeks {
  delta: number;
  gamma: number;
  vegaPerPoint: number;
  thetaPerDay: number;
}

export function GetVaultMarketOptionPositionResponsePositionsGreeksFromJSON(json: any): GetVaultMarketOptionPositionResponsePositionsGreeks {
  return GetVaultMarketOptionPositionResponsePositionsGreeksFromJSONTyped(json, false);
}

export function GetVaultMarketOptionPositionResponsePositionsGreeksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPositionResponsePositionsGreeks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'delta': json['delta'],
    'gamma': json['gamma'],
    'vegaPerPoint': json['vegaPerPoint'],
    'thetaPerDay': json['thetaPerDay'],
  };
}

export function GetVaultMarketOptionPositionResponsePositionsGreeksToJSON(value?: GetVaultMarketOptionPositionResponsePositionsGreeks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'delta': value.delta,
    'gamma': value.gamma,
    'vegaPerPoint': value.vegaPerPoint,
    'thetaPerDay': value.thetaPerDay,
  };
}

