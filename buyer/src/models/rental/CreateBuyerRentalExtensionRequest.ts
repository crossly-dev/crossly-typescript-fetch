import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalExtensionRequest {
  days: number;
}

export function CreateBuyerRentalExtensionRequestFromJSON(json: any): CreateBuyerRentalExtensionRequest {
  return CreateBuyerRentalExtensionRequestFromJSONTyped(json, false);
}

export function CreateBuyerRentalExtensionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
  };
}

export function CreateBuyerRentalExtensionRequestToJSON(value?: CreateBuyerRentalExtensionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
  };
}

