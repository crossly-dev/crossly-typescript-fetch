import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontConsignmentConsignorRequest {
  name?: string;
  email?: string | null;
  notes?: string | null;
  phone?: string | null;
  payoutMethod?: UpdateStorefrontConsignmentConsignorRequestPayoutMethodEnum;
  stripeAccountId?: string | null;
  defaultSplitBps?: number;
  archived?: boolean;
}

export enum UpdateStorefrontConsignmentConsignorRequestPayoutMethodEnum {
  Manual = 'manual',
  StripeConnectTransfer = 'stripe_connect_transfer'
}

export function UpdateStorefrontConsignmentConsignorRequestFromJSON(json: any): UpdateStorefrontConsignmentConsignorRequest {
  return UpdateStorefrontConsignmentConsignorRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontConsignmentConsignorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontConsignmentConsignorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
    'payoutMethod': !exists(json, 'payoutMethod') ? undefined : json['payoutMethod'],
    'stripeAccountId': !exists(json, 'stripeAccountId') ? undefined : json['stripeAccountId'],
    'defaultSplitBps': !exists(json, 'defaultSplitBps') ? undefined : json['defaultSplitBps'],
    'archived': !exists(json, 'archived') ? undefined : json['archived'],
  };
}

export function UpdateStorefrontConsignmentConsignorRequestToJSON(value?: UpdateStorefrontConsignmentConsignorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'email': value.email,
    'notes': value.notes,
    'phone': value.phone,
    'payoutMethod': value.payoutMethod,
    'stripeAccountId': value.stripeAccountId,
    'defaultSplitBps': value.defaultSplitBps,
    'archived': value.archived,
  };
}

