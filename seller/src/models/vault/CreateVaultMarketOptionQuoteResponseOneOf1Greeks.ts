import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionQuoteResponseOneOf1Greeks {
  delta: number;
  gamma: number;
  vegaPerPoint: number;
  thetaPerDay: number;
  rhoPerPoint: number;
}

export function CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSON(json: any): CreateVaultMarketOptionQuoteResponseOneOf1Greeks {
  return CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteResponseOneOf1Greeks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'delta': json['delta'],
    'gamma': json['gamma'],
    'vegaPerPoint': json['vegaPerPoint'],
    'thetaPerDay': json['thetaPerDay'],
    'rhoPerPoint': json['rhoPerPoint'],
  };
}

export function CreateVaultMarketOptionQuoteResponseOneOf1GreeksToJSON(value?: CreateVaultMarketOptionQuoteResponseOneOf1Greeks | null): any {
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
    'rhoPerPoint': value.rhoPerPoint,
  };
}

