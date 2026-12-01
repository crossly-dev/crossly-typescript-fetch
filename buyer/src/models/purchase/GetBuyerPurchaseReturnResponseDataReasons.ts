import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPurchaseReturnResponseDataReasons {
  reason: string;
  eligible: boolean;
  why?: string | null;
  deadline?: string | null;
}

export function GetBuyerPurchaseReturnResponseDataReasonsFromJSON(json: any): GetBuyerPurchaseReturnResponseDataReasons {
  return GetBuyerPurchaseReturnResponseDataReasonsFromJSONTyped(json, false);
}

export function GetBuyerPurchaseReturnResponseDataReasonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseReturnResponseDataReasons {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'eligible': json['eligible'],
    'why': !exists(json, 'why') ? undefined : json['why'],
    'deadline': !exists(json, 'deadline') ? undefined : json['deadline'],
  };
}

export function GetBuyerPurchaseReturnResponseDataReasonsToJSON(value?: GetBuyerPurchaseReturnResponseDataReasons | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'eligible': value.eligible,
    'why': value.why,
    'deadline': value.deadline,
  };
}

