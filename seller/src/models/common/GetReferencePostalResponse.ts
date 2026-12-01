import { exists, mapValues } from '../../runtime.ts';
export interface GetReferencePostalResponse {
  /**
   * ISO alpha-2 after territory normalization (PR → US).
   */
  country: string;
  /**
   * The code in its country's canonical shape.
   */
  postal: string;
  /**
   * True when the code fits the country's postal pattern (or the country has no pattern).
   */
  valid: boolean;
  state?: string | null;
  /**
   * The county as a 5-digit FIPS code (US only).
   */
  countyFips?: string | null;
  cbsa?: string | null;
  cbsaTitle?: string | null;
  csa?: string | null;
  csaTitle?: string | null;
  /**
   * Set for a US territory (PR, GU, VI, AS, MP, UM).
   */
  territory?: string | null;
  metroStatus: GetReferencePostalResponseMetroStatusEnum;
}

export enum GetReferencePostalResponseMetroStatusEnum {
  Known = 'known',
  Unmapped = 'unmapped',
  NoZip = 'no_zip'
}

export function GetReferencePostalResponseFromJSON(json: any): GetReferencePostalResponse {
  return GetReferencePostalResponseFromJSONTyped(json, false);
}

export function GetReferencePostalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReferencePostalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'country': json['country'],
    'postal': json['postal'],
    'valid': json['valid'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'countyFips': !exists(json, 'countyFips') ? undefined : json['countyFips'],
    'cbsa': !exists(json, 'cbsa') ? undefined : json['cbsa'],
    'cbsaTitle': !exists(json, 'cbsaTitle') ? undefined : json['cbsaTitle'],
    'csa': !exists(json, 'csa') ? undefined : json['csa'],
    'csaTitle': !exists(json, 'csaTitle') ? undefined : json['csaTitle'],
    'territory': !exists(json, 'territory') ? undefined : json['territory'],
    'metroStatus': json['metroStatus'],
  };
}

export function GetReferencePostalResponseToJSON(value?: GetReferencePostalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'country': value.country,
    'postal': value.postal,
    'valid': value.valid,
    'state': value.state,
    'countyFips': value.countyFips,
    'cbsa': value.cbsa,
    'cbsaTitle': value.cbsaTitle,
    'csa': value.csa,
    'csaTitle': value.csaTitle,
    'territory': value.territory,
    'metroStatus': value.metroStatus,
  };
}

