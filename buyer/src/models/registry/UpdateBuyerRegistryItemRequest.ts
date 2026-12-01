import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerRegistryItemRequest {
  desired: number;
}

export function UpdateBuyerRegistryItemRequestFromJSON(json: any): UpdateBuyerRegistryItemRequest {
  return UpdateBuyerRegistryItemRequestFromJSONTyped(json, false);
}

export function UpdateBuyerRegistryItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerRegistryItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'desired': json['desired'],
  };
}

export function UpdateBuyerRegistryItemRequestToJSON(value?: UpdateBuyerRegistryItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'desired': value.desired,
  };
}

