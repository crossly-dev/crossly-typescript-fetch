import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorAgreementRequestTerms,
  CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON,
  CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSONTyped,
  CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON,
} from './CreateStorefrontConsignmentConsignorAgreementRequestTerms.ts';

export interface CreateStorefrontConsignmentConsignorAgreementRequest {
  terms: CreateStorefrontConsignmentConsignorAgreementRequestTerms;
  /**
   * The consignor's typed name; with `signed` it is their signature.
   */
  signatureName?: string | null;
  signed?: boolean;
}

export function CreateStorefrontConsignmentConsignorAgreementRequestFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementRequest {
  return CreateStorefrontConsignmentConsignorAgreementRequestFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorAgreementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'terms': CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON(json['terms']),
    'signatureName': !exists(json, 'signatureName') ? undefined : json['signatureName'],
    'signed': !exists(json, 'signed') ? undefined : json['signed'],
  };
}

export function CreateStorefrontConsignmentConsignorAgreementRequestToJSON(value?: CreateStorefrontConsignmentConsignorAgreementRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'terms': CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON(value.terms),
    'signatureName': value.signatureName,
    'signed': value.signed,
  };
}

