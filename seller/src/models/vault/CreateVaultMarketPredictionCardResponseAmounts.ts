import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionCardResponseAmounts {
  contracts: number;
  paid: string;
  won: string;
}

export function CreateVaultMarketPredictionCardResponseAmountsFromJSON(json: any): CreateVaultMarketPredictionCardResponseAmounts {
  return CreateVaultMarketPredictionCardResponseAmountsFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionCardResponseAmountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCardResponseAmounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contracts': json['contracts'],
    'paid': json['paid'],
    'won': json['won'],
  };
}

export function CreateVaultMarketPredictionCardResponseAmountsToJSON(value?: CreateVaultMarketPredictionCardResponseAmounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contracts': value.contracts,
    'paid': value.paid,
    'won': value.won,
  };
}

