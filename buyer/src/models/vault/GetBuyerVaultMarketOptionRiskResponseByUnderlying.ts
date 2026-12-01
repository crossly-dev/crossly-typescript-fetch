import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionRiskResponseByUnderlying {
  name: string;
  beta?: number | null;
  betaWeightedDelta?: number | null;
  scenarioPnlCents: number;
  underlying: string;
  spotCents: number;
  /**
   * Contracts-equivalent of the underlying (units).
   */
  delta: number;
  gamma: number;
  vegaPerPoint: number;
  thetaPerDay: number;
  /**
   * Delta x spot: the dollar exposure to a 1x move, cents.
   */
  deltaCents: number;
  /**
   * P&L for a 1% move from gamma alone: 0.5 x gamma x (1% spot)^2, cents.
   */
  gammaPerPctCents: number;
}

export function GetBuyerVaultMarketOptionRiskResponseByUnderlyingFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponseByUnderlying {
  return GetBuyerVaultMarketOptionRiskResponseByUnderlyingFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionRiskResponseByUnderlyingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponseByUnderlying {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'beta': !exists(json, 'beta') ? undefined : json['beta'],
    'betaWeightedDelta': !exists(json, 'betaWeightedDelta') ? undefined : json['betaWeightedDelta'],
    'scenarioPnlCents': json['scenarioPnlCents'],
    'underlying': json['underlying'],
    'spotCents': json['spotCents'],
    'delta': json['delta'],
    'gamma': json['gamma'],
    'vegaPerPoint': json['vegaPerPoint'],
    'thetaPerDay': json['thetaPerDay'],
    'deltaCents': json['deltaCents'],
    'gammaPerPctCents': json['gammaPerPctCents'],
  };
}

export function GetBuyerVaultMarketOptionRiskResponseByUnderlyingToJSON(value?: GetBuyerVaultMarketOptionRiskResponseByUnderlying | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'beta': value.beta,
    'betaWeightedDelta': value.betaWeightedDelta,
    'scenarioPnlCents': value.scenarioPnlCents,
    'underlying': value.underlying,
    'spotCents': value.spotCents,
    'delta': value.delta,
    'gamma': value.gamma,
    'vegaPerPoint': value.vegaPerPoint,
    'thetaPerDay': value.thetaPerDay,
    'deltaCents': value.deltaCents,
    'gammaPerPctCents': value.gammaPerPctCents,
  };
}

