import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkRequest {
  items: Array<any>;
}

export function CreateListingBulkRequestFromJSON(json: any): CreateListingBulkRequest {
  return CreateListingBulkRequestFromJSONTyped(json, false);
}

export function CreateListingBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': json['items'],
  };
}

export function CreateListingBulkRequestToJSON(value?: CreateListingBulkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items,
  };
}

