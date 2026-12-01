import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketIndexBuyResponseResultsOrder {
  id: string;
  status: string;
  filledQuantity: number;
}

export function CreateVaultMarketIndexBuyResponseResultsOrderFromJSON(json: any): CreateVaultMarketIndexBuyResponseResultsOrder {
  return CreateVaultMarketIndexBuyResponseResultsOrderFromJSONTyped(json, false);
}

export function CreateVaultMarketIndexBuyResponseResultsOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIndexBuyResponseResultsOrder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'filledQuantity': json['filledQuantity'],
  };
}

export function CreateVaultMarketIndexBuyResponseResultsOrderToJSON(value?: CreateVaultMarketIndexBuyResponseResultsOrder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'filledQuantity': value.filledQuantity,
  };
}

