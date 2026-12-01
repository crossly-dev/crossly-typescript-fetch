import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingCustomRequest {
  /**
   * null clears.
   */
  hsCode?: string | null;
  /**
   * ISO 3166-1 alpha-2; null clears.
   */
  countryOfOrigin?: string | null;
  /**
   * Countries this item must not ship to. Unknown codes are dropped; [] clears.
   */
  restrictedCountries?: Array<string>;
}

export function UpdateListingCustomRequestFromJSON(json: any): UpdateListingCustomRequest {
  return UpdateListingCustomRequestFromJSONTyped(json, false);
}

export function UpdateListingCustomRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hsCode': !exists(json, 'hsCode') ? undefined : json['hsCode'],
    'countryOfOrigin': !exists(json, 'countryOfOrigin') ? undefined : json['countryOfOrigin'],
    'restrictedCountries': !exists(json, 'restrictedCountries') ? undefined : json['restrictedCountries'],
  };
}

export function UpdateListingCustomRequestToJSON(value?: UpdateListingCustomRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hsCode': value.hsCode,
    'countryOfOrigin': value.countryOfOrigin,
    'restrictedCountries': value.restrictedCountries,
  };
}

