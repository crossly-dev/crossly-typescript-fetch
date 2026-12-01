import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorAgreementResponseDataTerms,
  CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSON,
  CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSONTyped,
  CreateStorefrontConsignmentConsignorAgreementResponseDataTermsToJSON,
} from './CreateStorefrontConsignmentConsignorAgreementResponseDataTerms.ts';

export interface CreateStorefrontConsignmentConsignorAgreementResponseData {
  id: string;
  consignorId: string;
  terms: CreateStorefrontConsignmentConsignorAgreementResponseDataTerms;
  signedAt?: string | null;
  signatureName?: string | null;
  createdAt: string;
}

export function CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementResponseData {
  return CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'consignorId': json['consignorId'],
    'terms': CreateStorefrontConsignmentConsignorAgreementResponseDataTermsFromJSON(json['terms']),
    'signedAt': !exists(json, 'signedAt') ? undefined : json['signedAt'],
    'signatureName': !exists(json, 'signatureName') ? undefined : json['signatureName'],
    'createdAt': json['createdAt'],
  };
}

export function CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON(value?: CreateStorefrontConsignmentConsignorAgreementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'consignorId': value.consignorId,
    'terms': CreateStorefrontConsignmentConsignorAgreementResponseDataTermsToJSON(value.terms),
    'signedAt': value.signedAt,
    'signatureName': value.signatureName,
    'createdAt': value.createdAt,
  };
}

