import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalReturnShippedRequest {
  photos?: Array<string>;
}

export function CreateBuyerRentalReturnShippedRequestFromJSON(json: any): CreateBuyerRentalReturnShippedRequest {
  return CreateBuyerRentalReturnShippedRequestFromJSONTyped(json, false);
}

export function CreateBuyerRentalReturnShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalReturnShippedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'photos': !exists(json, 'photos') ? undefined : json['photos'],
  };
}

export function CreateBuyerRentalReturnShippedRequestToJSON(value?: CreateBuyerRentalReturnShippedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'photos': value.photos,
  };
}

