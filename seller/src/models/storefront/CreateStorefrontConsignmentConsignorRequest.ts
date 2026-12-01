import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorAgreementRequest,
  CreateStorefrontConsignmentConsignorAgreementRequestFromJSON,
  CreateStorefrontConsignmentConsignorAgreementRequestFromJSONTyped,
  CreateStorefrontConsignmentConsignorAgreementRequestToJSON,
} from './CreateStorefrontConsignmentConsignorAgreementRequest.ts';

export interface CreateStorefrontConsignmentConsignorRequest {
  name: string;
  email?: string | null;
  phone?: string | null;
  payoutMethod?: CreateStorefrontConsignmentConsignorRequestPayoutMethodEnum;
  stripeAccountId?: string | null;
  notes?: string | null;
  agreement?: CreateStorefrontConsignmentConsignorAgreementRequest;
}

export enum CreateStorefrontConsignmentConsignorRequestPayoutMethodEnum {
  Manual = 'manual',
  StripeConnectTransfer = 'stripe_connect_transfer'
}

export function CreateStorefrontConsignmentConsignorRequestFromJSON(json: any): CreateStorefrontConsignmentConsignorRequest {
  return CreateStorefrontConsignmentConsignorRequestFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
    'payoutMethod': !exists(json, 'payoutMethod') ? undefined : json['payoutMethod'],
    'stripeAccountId': !exists(json, 'stripeAccountId') ? undefined : json['stripeAccountId'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'agreement': !exists(json, 'agreement') ? undefined : CreateStorefrontConsignmentConsignorAgreementRequestFromJSON(json['agreement']),
  };
}

export function CreateStorefrontConsignmentConsignorRequestToJSON(value?: CreateStorefrontConsignmentConsignorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'email': value.email,
    'phone': value.phone,
    'payoutMethod': value.payoutMethod,
    'stripeAccountId': value.stripeAccountId,
    'notes': value.notes,
    'agreement': CreateStorefrontConsignmentConsignorAgreementRequestToJSON(value.agreement),
  };
}

