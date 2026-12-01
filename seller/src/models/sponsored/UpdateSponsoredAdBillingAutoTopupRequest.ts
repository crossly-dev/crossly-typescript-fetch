import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSponsoredAdBillingAutoTopupRequest {
  enabled: boolean;
  thresholdCents?: number;
  amountCents?: number;
}

export function UpdateSponsoredAdBillingAutoTopupRequestFromJSON(json: any): UpdateSponsoredAdBillingAutoTopupRequest {
  return UpdateSponsoredAdBillingAutoTopupRequestFromJSONTyped(json, false);
}

export function UpdateSponsoredAdBillingAutoTopupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBillingAutoTopupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'thresholdCents': !exists(json, 'thresholdCents') ? undefined : json['thresholdCents'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
  };
}

export function UpdateSponsoredAdBillingAutoTopupRequestToJSON(value?: UpdateSponsoredAdBillingAutoTopupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'thresholdCents': value.thresholdCents,
    'amountCents': value.amountCents,
  };
}

