import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketModelResponseRisk {
  leverage: boolean;
  shorts: boolean;
  markRisk: boolean;
}

export function GetVaultMarketMarketModelResponseRiskFromJSON(json: any): GetVaultMarketMarketModelResponseRisk {
  return GetVaultMarketMarketModelResponseRiskFromJSONTyped(json, false);
}

export function GetVaultMarketMarketModelResponseRiskFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseRisk {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'leverage': json['leverage'],
    'shorts': json['shorts'],
    'markRisk': json['markRisk'],
  };
}

export function GetVaultMarketMarketModelResponseRiskToJSON(value?: GetVaultMarketMarketModelResponseRisk | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'leverage': value.leverage,
    'shorts': value.shorts,
    'markRisk': value.markRisk,
  };
}

