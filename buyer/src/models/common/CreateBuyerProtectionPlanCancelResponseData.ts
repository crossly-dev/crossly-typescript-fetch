import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerProtectionPlanCancelResponseData {
  refundCents: number;
}

export function CreateBuyerProtectionPlanCancelResponseDataFromJSON(json: any): CreateBuyerProtectionPlanCancelResponseData {
  return CreateBuyerProtectionPlanCancelResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerProtectionPlanCancelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerProtectionPlanCancelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundCents': json['refundCents'],
  };
}

export function CreateBuyerProtectionPlanCancelResponseDataToJSON(value?: CreateBuyerProtectionPlanCancelResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundCents': value.refundCents,
  };
}

