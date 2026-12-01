import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorAgreementRequestTerms,
  CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON,
  CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSONTyped,
  CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON,
} from './CreateStorefrontConsignmentConsignorAgreementRequestTerms.ts';

export interface UpdateStorefrontConsignmentSettingRequest {
  accepting?: boolean;
  showOnProfile?: boolean;
  intro?: string | null;
  terms?: CreateStorefrontConsignmentConsignorAgreementRequestTerms;
}

export function UpdateStorefrontConsignmentSettingRequestFromJSON(json: any): UpdateStorefrontConsignmentSettingRequest {
  return UpdateStorefrontConsignmentSettingRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontConsignmentSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontConsignmentSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accepting': !exists(json, 'accepting') ? undefined : json['accepting'],
    'showOnProfile': !exists(json, 'showOnProfile') ? undefined : json['showOnProfile'],
    'intro': !exists(json, 'intro') ? undefined : json['intro'],
    'terms': !exists(json, 'terms') ? undefined : CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON(json['terms']),
  };
}

export function UpdateStorefrontConsignmentSettingRequestToJSON(value?: UpdateStorefrontConsignmentSettingRequest | null): any {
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
    'terms': CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON(value.terms),
  };
}

