import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionStrategyPreviewResponseGreeks {
  delta: number;
  gamma: number;
  vegaPerPoint: number;
  thetaPerDay: number;
}

export function CreateVaultMarketOptionStrategyPreviewResponseGreeksFromJSON(json: any): CreateVaultMarketOptionStrategyPreviewResponseGreeks {
  return CreateVaultMarketOptionStrategyPreviewResponseGreeksFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionStrategyPreviewResponseGreeksFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionStrategyPreviewResponseGreeks {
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

export function CreateVaultMarketOptionStrategyPreviewResponseGreeksToJSON(value?: CreateVaultMarketOptionStrategyPreviewResponseGreeks | null): any {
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

