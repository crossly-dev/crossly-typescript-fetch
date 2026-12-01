import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdBillingResponseDataFundsCashAutoTopup {
  enabled: boolean;
  thresholdCents: number;
  amountCents: number;
  lastError?: string | null;
  failedAt?: string | null;
}

export function GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsCashAutoTopup {
  return GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsCashAutoTopup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'thresholdCents': json['thresholdCents'],
    'amountCents': json['amountCents'],
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'failedAt': !exists(json, 'failedAt') ? undefined : json['failedAt'],
  };
}

export function GetSponsoredAdBillingResponseDataFundsCashAutoTopupToJSON(value?: GetSponsoredAdBillingResponseDataFundsCashAutoTopup | null): any {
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
    'lastError': value.lastError,
    'failedAt': value.failedAt,
  };
}

