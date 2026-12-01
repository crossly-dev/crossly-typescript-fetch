import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketProOrderCancelAllResponse {
  cancelled: number;
}

export function CreateVaultMarketProOrderCancelAllResponseFromJSON(json: any): CreateVaultMarketProOrderCancelAllResponse {
  return CreateVaultMarketProOrderCancelAllResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketProOrderCancelAllResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOrderCancelAllResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cancelled': json['cancelled'],
  };
}

export function CreateVaultMarketProOrderCancelAllResponseToJSON(value?: CreateVaultMarketProOrderCancelAllResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cancelled': value.cancelled,
  };
}

