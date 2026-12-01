import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalClaimResponseRequest {
  accept: boolean;
}

export function CreateBuyerRentalClaimResponseRequestFromJSON(json: any): CreateBuyerRentalClaimResponseRequest {
  return CreateBuyerRentalClaimResponseRequestFromJSONTyped(json, false);
}

export function CreateBuyerRentalClaimResponseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalClaimResponseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accept': json['accept'],
  };
}

export function CreateBuyerRentalClaimResponseRequestToJSON(value?: CreateBuyerRentalClaimResponseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accept': value.accept,
  };
}

