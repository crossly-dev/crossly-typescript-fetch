import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldMarketListingResponseData {
  cancelled?: boolean;
  withdrawn?: boolean;
}

export function DeleteWorldMarketListingResponseDataFromJSON(json: any): DeleteWorldMarketListingResponseData {
  return DeleteWorldMarketListingResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldMarketListingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldMarketListingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cancelled': !exists(json, 'cancelled') ? undefined : json['cancelled'],
    'withdrawn': !exists(json, 'withdrawn') ? undefined : json['withdrawn'],
  };
}

export function DeleteWorldMarketListingResponseDataToJSON(value?: DeleteWorldMarketListingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cancelled': value.cancelled,
    'withdrawn': value.withdrawn,
  };
}

