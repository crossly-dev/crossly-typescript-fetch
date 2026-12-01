import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleCartResponseDataTaxExempt {
  approved: boolean;
  status?: string | null;
}

export function GetBuyerWholesaleCartResponseDataTaxExemptFromJSON(json: any): GetBuyerWholesaleCartResponseDataTaxExempt {
  return GetBuyerWholesaleCartResponseDataTaxExemptFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseDataTaxExemptFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataTaxExempt {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'approved': json['approved'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function GetBuyerWholesaleCartResponseDataTaxExemptToJSON(value?: GetBuyerWholesaleCartResponseDataTaxExempt | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'approved': value.approved,
    'status': value.status,
  };
}

