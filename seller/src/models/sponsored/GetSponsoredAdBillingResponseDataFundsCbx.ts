import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdBillingResponseDataFundsCbx {
  live: boolean;
  spendableCents: number;
}

export function GetSponsoredAdBillingResponseDataFundsCbxFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsCbx {
  return GetSponsoredAdBillingResponseDataFundsCbxFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataFundsCbxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsCbx {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'live': json['live'],
    'spendableCents': json['spendableCents'],
  };
}

export function GetSponsoredAdBillingResponseDataFundsCbxToJSON(value?: GetSponsoredAdBillingResponseDataFundsCbx | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'live': value.live,
    'spendableCents': value.spendableCents,
  };
}

