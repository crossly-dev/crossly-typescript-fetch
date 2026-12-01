import { exists, mapValues } from '../../runtime.ts';
export interface CreateRentalShippedRequest {
  photos?: Array<string>;
}

export function CreateRentalShippedRequestFromJSON(json: any): CreateRentalShippedRequest {
  return CreateRentalShippedRequestFromJSONTyped(json, false);
}

export function CreateRentalShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalShippedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'photos': !exists(json, 'photos') ? undefined : json['photos'],
  };
}

export function CreateRentalShippedRequestToJSON(value?: CreateRentalShippedRequest | null): any {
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

