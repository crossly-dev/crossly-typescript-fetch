import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalArrivalPhotoRequest {
  photos: Array<string>;
}

export function CreateBuyerRentalArrivalPhotoRequestFromJSON(json: any): CreateBuyerRentalArrivalPhotoRequest {
  return CreateBuyerRentalArrivalPhotoRequestFromJSONTyped(json, false);
}

export function CreateBuyerRentalArrivalPhotoRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalArrivalPhotoRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'photos': json['photos'],
  };
}

export function CreateBuyerRentalArrivalPhotoRequestToJSON(value?: CreateBuyerRentalArrivalPhotoRequest | null): any {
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

