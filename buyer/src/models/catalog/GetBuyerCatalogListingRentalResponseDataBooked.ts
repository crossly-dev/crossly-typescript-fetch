import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataBooked {
  start: string;
  end: string;
}

export function GetBuyerCatalogListingRentalResponseDataBookedFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataBooked {
  return GetBuyerCatalogListingRentalResponseDataBookedFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataBookedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataBooked {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': json['start'],
    'end': json['end'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataBookedToJSON(value?: GetBuyerCatalogListingRentalResponseDataBooked | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'start': value.start,
    'end': value.end,
  };
}

