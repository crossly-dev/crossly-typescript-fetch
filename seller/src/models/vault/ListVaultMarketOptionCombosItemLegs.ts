import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOptionCombosItemLegs {
  contractId: string;
  side: ListVaultMarketOptionCombosItemLegsSideEnum;
  ratio: number;
}

export enum ListVaultMarketOptionCombosItemLegsSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketOptionCombosItemLegsFromJSON(json: any): ListVaultMarketOptionCombosItemLegs {
  return ListVaultMarketOptionCombosItemLegsFromJSONTyped(json, false);
}

export function ListVaultMarketOptionCombosItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionCombosItemLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'side': json['side'],
    'ratio': json['ratio'],
  };
}

export function ListVaultMarketOptionCombosItemLegsToJSON(value?: ListVaultMarketOptionCombosItemLegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contractId': value.contractId,
    'side': value.side,
    'ratio': value.ratio,
  };
}

