import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleBuyerTermRequest {
  netDays: number;
  creditLimitCents?: number | null;
  discountPercentBps?: number;
  active?: boolean;
}

export function UpdateWholesaleBuyerTermRequestFromJSON(json: any): UpdateWholesaleBuyerTermRequest {
  return UpdateWholesaleBuyerTermRequestFromJSONTyped(json, false);
}

export function UpdateWholesaleBuyerTermRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleBuyerTermRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'netDays': json['netDays'],
    'creditLimitCents': !exists(json, 'creditLimitCents') ? undefined : json['creditLimitCents'],
    'discountPercentBps': !exists(json, 'discountPercentBps') ? undefined : json['discountPercentBps'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateWholesaleBuyerTermRequestToJSON(value?: UpdateWholesaleBuyerTermRequest | null): any {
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

