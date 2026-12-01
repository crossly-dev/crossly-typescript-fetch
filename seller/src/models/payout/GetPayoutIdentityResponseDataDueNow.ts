import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutIdentityResponseDataDueNow {
  /**
   * Every Stripe key this line stands for (a date of birth is three).
   */
  keys: Array<string>;
  label: string;
}

export function GetPayoutIdentityResponseDataDueNowFromJSON(json: any): GetPayoutIdentityResponseDataDueNow {
  return GetPayoutIdentityResponseDataDueNowFromJSONTyped(json, false);
}

export function GetPayoutIdentityResponseDataDueNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutIdentityResponseDataDueNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keys': json['keys'],
    'label': json['label'],
  };
}

export function GetPayoutIdentityResponseDataDueNowToJSON(value?: GetPayoutIdentityResponseDataDueNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keys': value.keys,
    'label': value.label,
  };
}

