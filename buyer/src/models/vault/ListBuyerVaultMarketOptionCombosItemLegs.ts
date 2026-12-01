import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketOptionCombosItemLegs {
  contractId: string;
  side: ListBuyerVaultMarketOptionCombosItemLegsSideEnum;
  ratio: number;
}

export enum ListBuyerVaultMarketOptionCombosItemLegsSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListBuyerVaultMarketOptionCombosItemLegsFromJSON(json: any): ListBuyerVaultMarketOptionCombosItemLegs {
  return ListBuyerVaultMarketOptionCombosItemLegsFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketOptionCombosItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionCombosItemLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'side': json['side'],
    'ratio': json['ratio'],
  };
}

export function ListBuyerVaultMarketOptionCombosItemLegsToJSON(value?: ListBuyerVaultMarketOptionCombosItemLegs | null): any {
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

