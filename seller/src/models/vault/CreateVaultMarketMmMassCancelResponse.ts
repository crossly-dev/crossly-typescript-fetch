import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketMmMassCancelResponse {
  orders: number;
  legs: number;
}

export function CreateVaultMarketMmMassCancelResponseFromJSON(json: any): CreateVaultMarketMmMassCancelResponse {
  return CreateVaultMarketMmMassCancelResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketMmMassCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketMmMassCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orders': json['orders'],
    'legs': json['legs'],
  };
}

export function CreateVaultMarketMmMassCancelResponseToJSON(value?: CreateVaultMarketMmMassCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orders': value.orders,
    'legs': value.legs,
  };
}

