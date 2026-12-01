import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskStatResponseBeta {
  to: string;
  beta?: number | null;
  n: number;
}

export function GetVaultMarketRiskStatResponseBetaFromJSON(json: any): GetVaultMarketRiskStatResponseBeta {
  return GetVaultMarketRiskStatResponseBetaFromJSONTyped(json, false);
}

export function GetVaultMarketRiskStatResponseBetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskStatResponseBeta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'to': json['to'],
    'beta': !exists(json, 'beta') ? undefined : json['beta'],
    'n': json['n'],
  };
}

export function GetVaultMarketRiskStatResponseBetaToJSON(value?: GetVaultMarketRiskStatResponseBeta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'to': value.to,
    'beta': value.beta,
    'n': value.n,
  };
}

