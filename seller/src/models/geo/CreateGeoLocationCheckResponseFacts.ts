import { exists, mapValues } from '../../runtime.ts';
/**
 * The buyer address as the rules saw it.
 */
export interface CreateGeoLocationCheckResponseFacts {
  country: string;
  state?: string | null;
  territory?: string | null;
  postalCompact?: string | null;
  zip5?: string | null;
  cbsa?: string | null;
  csa?: string | null;
  metroStatus: CreateGeoLocationCheckResponseFactsMetroStatusEnum;
  isPoBox: boolean;
  /**
   * A full address, including a postal code where the country has one.
   */
  complete: boolean;
}

export enum CreateGeoLocationCheckResponseFactsMetroStatusEnum {
  Known = 'known',
  Unmapped = 'unmapped',
  NoZip = 'no_zip'
}

export function CreateGeoLocationCheckResponseFactsFromJSON(json: any): CreateGeoLocationCheckResponseFacts {
  return CreateGeoLocationCheckResponseFactsFromJSONTyped(json, false);
}

export function CreateGeoLocationCheckResponseFactsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckResponseFacts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'country': json['country'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'territory': !exists(json, 'territory') ? undefined : json['territory'],
    'postalCompact': !exists(json, 'postalCompact') ? undefined : json['postalCompact'],
    'zip5': !exists(json, 'zip5') ? undefined : json['zip5'],
    'cbsa': !exists(json, 'cbsa') ? undefined : json['cbsa'],
    'csa': !exists(json, 'csa') ? undefined : json['csa'],
    'metroStatus': json['metroStatus'],
    'isPoBox': json['isPoBox'],
    'complete': json['complete'],
  };
}

export function CreateGeoLocationCheckResponseFactsToJSON(value?: CreateGeoLocationCheckResponseFacts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'country': value.country,
    'state': value.state,
    'territory': value.territory,
    'postalCompact': value.postalCompact,
    'zip5': value.zip5,
    'cbsa': value.cbsa,
    'csa': value.csa,
    'metroStatus': value.metroStatus,
    'isPoBox': value.isPoBox,
    'complete': value.complete,
  };
}

