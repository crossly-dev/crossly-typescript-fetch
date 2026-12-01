import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingCertResponseData {
  graderSlug: string;
  graderName: string;
  grade: string;
  qualifier?: string | null;
  certNumber?: string | null;
  /**
   * The grader's own cert page — always offered, verified or not.
   */
  lookupUrl?: string | null;
  status: GetBuyerListingCertResponseDataStatusEnum;
  /**
   * The grader's label for the cert, e.g. 'GEM MT 10'.
   */
  label?: string | null;
  population?: number | null;
  popHigher?: number | null;
  checkedAt?: string | null;
}

export enum GetBuyerListingCertResponseDataStatusEnum {
  Verified = 'verified',
  Mismatch = 'mismatch',
  NotFound = 'not_found',
  Unchecked = 'unchecked'
}

export function GetBuyerListingCertResponseDataFromJSON(json: any): GetBuyerListingCertResponseData {
  return GetBuyerListingCertResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingCertResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingCertResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'grade': json['grade'],
    'qualifier': !exists(json, 'qualifier') ? undefined : json['qualifier'],
    'certNumber': !exists(json, 'certNumber') ? undefined : json['certNumber'],
    'lookupUrl': !exists(json, 'lookupUrl') ? undefined : json['lookupUrl'],
    'status': json['status'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'population': !exists(json, 'population') ? undefined : json['population'],
    'popHigher': !exists(json, 'popHigher') ? undefined : json['popHigher'],
    'checkedAt': !exists(json, 'checkedAt') ? undefined : json['checkedAt'],
  };
}

export function GetBuyerListingCertResponseDataToJSON(value?: GetBuyerListingCertResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'grade': value.grade,
    'qualifier': value.qualifier,
    'certNumber': value.certNumber,
    'lookupUrl': value.lookupUrl,
    'status': value.status,
    'label': value.label,
    'population': value.population,
    'popHigher': value.popHigher,
    'checkedAt': value.checkedAt,
  };
}

