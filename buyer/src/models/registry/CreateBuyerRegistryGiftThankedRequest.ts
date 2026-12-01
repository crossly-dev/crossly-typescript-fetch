import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRegistryGiftThankedRequest {
  thanked: boolean;
}

export function CreateBuyerRegistryGiftThankedRequestFromJSON(json: any): CreateBuyerRegistryGiftThankedRequest {
  return CreateBuyerRegistryGiftThankedRequestFromJSONTyped(json, false);
}

export function CreateBuyerRegistryGiftThankedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryGiftThankedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'thanked': json['thanked'],
  };
}

export function CreateBuyerRegistryGiftThankedRequestToJSON(value?: CreateBuyerRegistryGiftThankedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'thanked': value.thanked,
  };
}

