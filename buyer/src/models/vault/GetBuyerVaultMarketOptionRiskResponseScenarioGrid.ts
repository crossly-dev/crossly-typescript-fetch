import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionRiskResponseScenarioGrid {
  priceShift: number;
  volShift: number;
  pnlCents: number;
}

export function GetBuyerVaultMarketOptionRiskResponseScenarioGridFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponseScenarioGrid {
  return GetBuyerVaultMarketOptionRiskResponseScenarioGridFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionRiskResponseScenarioGridFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponseScenarioGrid {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceShift': json['priceShift'],
    'volShift': json['volShift'],
    'pnlCents': json['pnlCents'],
  };
}

export function GetBuyerVaultMarketOptionRiskResponseScenarioGridToJSON(value?: GetBuyerVaultMarketOptionRiskResponseScenarioGrid | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceShift': value.priceShift,
    'volShift': value.volShift,
    'pnlCents': value.pnlCents,
  };
}

