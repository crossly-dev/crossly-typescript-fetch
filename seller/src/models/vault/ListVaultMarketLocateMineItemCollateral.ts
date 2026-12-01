import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketLocateMineItemCollateral {
  returnInKindUnits: number;
  standardUnits: number;
  standardBps: number;
  returnInKindBps: number;
}

export function ListVaultMarketLocateMineItemCollateralFromJSON(json: any): ListVaultMarketLocateMineItemCollateral {
  return ListVaultMarketLocateMineItemCollateralFromJSONTyped(json, false);
}

export function ListVaultMarketLocateMineItemCollateralFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLocateMineItemCollateral {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnInKindUnits': json['returnInKindUnits'],
    'standardUnits': json['standardUnits'],
    'standardBps': json['standardBps'],
    'returnInKindBps': json['returnInKindBps'],
  };
}

export function ListVaultMarketLocateMineItemCollateralToJSON(value?: ListVaultMarketLocateMineItemCollateral | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'returnInKindUnits': value.returnInKindUnits,
    'standardUnits': value.standardUnits,
    'standardBps': value.standardBps,
    'returnInKindBps': value.returnInKindBps,
  };
}

