import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionEventResponseRisk {
  /**
   * What was paid for what is held now, cents.
   */
  costCents: number;
  /**
   * The least the holdings pay back whatever the value (cents).
   */
  guaranteedCents: number;
  /**
   * The most they can pay back.
   */
  bestCents: number;
  /**
   * cost - guaranteed, never below 0: what can really be lost.
   */
  worstLossCents: number;
  /**
   * best - cost: what can be won at most (may be negative).
   */
  bestGainCents: number;
  /**
   * The sum of every market's own cost: what is at risk without netting.
   */
  grossAtRiskCents: number;
  /**
   * grossAtRisk - worstLoss: what netting gives back as room.
   */
  nettedCents: number;
}

export function GetVaultMarketPredictionEventResponseRiskFromJSON(json: any): GetVaultMarketPredictionEventResponseRisk {
  return GetVaultMarketPredictionEventResponseRiskFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionEventResponseRiskFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionEventResponseRisk {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'costCents': json['costCents'],
    'guaranteedCents': json['guaranteedCents'],
    'bestCents': json['bestCents'],
    'worstLossCents': json['worstLossCents'],
    'bestGainCents': json['bestGainCents'],
    'grossAtRiskCents': json['grossAtRiskCents'],
    'nettedCents': json['nettedCents'],
  };
}

export function GetVaultMarketPredictionEventResponseRiskToJSON(value?: GetVaultMarketPredictionEventResponseRisk | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'costCents': value.costCents,
    'guaranteedCents': value.guaranteedCents,
    'bestCents': value.bestCents,
    'worstLossCents': value.worstLossCents,
    'bestGainCents': value.bestGainCents,
    'grossAtRiskCents': value.grossAtRiskCents,
    'nettedCents': value.nettedCents,
  };
}

