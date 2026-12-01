import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingCustomResponseData {
  listingId: string;
  hsCode?: string | null;
  countryOfOrigin?: string | null;
  restrictedCountries: Array<string>;
}

export function UpdateListingCustomResponseDataFromJSON(json: any): UpdateListingCustomResponseData {
  return UpdateListingCustomResponseDataFromJSONTyped(json, false);
}

export function UpdateListingCustomResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'hsCode': !exists(json, 'hsCode') ? undefined : json['hsCode'],
    'countryOfOrigin': !exists(json, 'countryOfOrigin') ? undefined : json['countryOfOrigin'],
    'restrictedCountries': json['restrictedCountries'],
  };
}

export function UpdateListingCustomResponseDataToJSON(value?: UpdateListingCustomResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'hsCode': value.hsCode,
    'countryOfOrigin': value.countryOfOrigin,
    'restrictedCountries': value.restrictedCountries,
  };
}

