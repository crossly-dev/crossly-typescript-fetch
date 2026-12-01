import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingByIdRequest {
  ids: Array<string>;
}

export function CreateListingByIdRequestFromJSON(json: any): CreateListingByIdRequest {
  return CreateListingByIdRequestFromJSONTyped(json, false);
}

export function CreateListingByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingByIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
  };
}

export function CreateListingByIdRequestToJSON(value?: CreateListingByIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
  };
}

