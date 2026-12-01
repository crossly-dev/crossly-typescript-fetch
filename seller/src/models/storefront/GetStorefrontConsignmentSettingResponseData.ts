import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorAgreementResponseDataTerms,
  CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSON,
  CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSONTyped,
  CreateStorefrontConsignmentConsignorAgreementResponseDataTermsToJSON,
} from './CreateStorefrontConsignmentConsignorAgreementResponseDataTerms.ts';

export interface GetStorefrontConsignmentSettingResponseData {
  /**
   * The public intake page takes submissions.
   */
  accepting: boolean;
  /**
   * The shop profile shows the "Consign with us" block (only while accepting).
   */
  showOnProfile: boolean;
  intro?: string | null;
  terms: CreateStorefrontConsignmentConsignorAgreementResponseDataTerms;
}

export function GetStorefrontConsignmentSettingResponseDataFromJSON(json: any): GetStorefrontConsignmentSettingResponseData {
  return GetStorefrontConsignmentSettingResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accepting': json['accepting'],
    'showOnProfile': json['showOnProfile'],
    'intro': !exists(json, 'intro') ? undefined : json['intro'],
    'terms': CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSON(json['terms']),
  };
}

export function GetStorefrontConsignmentSettingResponseDataToJSON(value?: GetStorefrontConsignmentSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accepting': value.accepting,
    'showOnProfile': value.showOnProfile,
    'intro': value.intro,
    'terms': CreateStorefrontConsignmentConsignorAgreementResponseDataTermsToJSON(value.terms),
  };
}

