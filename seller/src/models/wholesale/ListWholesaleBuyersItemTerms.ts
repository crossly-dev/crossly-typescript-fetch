import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleBuyersItemTerms {
  netDays: number;
  creditLimitCents?: number | null;
  discountPercentBps: number;
  active: boolean;
}

export function ListWholesaleBuyersItemTermsFromJSON(json: any): ListWholesaleBuyersItemTerms {
  return ListWholesaleBuyersItemTermsFromJSONTyped(json, false);
}

export function ListWholesaleBuyersItemTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleBuyersItemTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'netDays': json['netDays'],
    'creditLimitCents': !exists(json, 'creditLimitCents') ? undefined : json['creditLimitCents'],
    'discountPercentBps': json['discountPercentBps'],
    'active': json['active'],
  };
}

export function ListWholesaleBuyersItemTermsToJSON(value?: ListWholesaleBuyersItemTerms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'netDays': value.netDays,
    'creditLimitCents': value.creditLimitCents,
    'discountPercentBps': value.discountPercentBps,
    'active': value.active,
  };
}

