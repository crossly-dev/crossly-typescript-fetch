import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxRedemptionResponseData {
  redemptionId: string;
  duplicate: boolean;
  baseUnits: string;
  chargedCents: number;
  discountBps: number;
}

export function CreateCbxRedemptionResponseDataFromJSON(json: any): CreateCbxRedemptionResponseData {
  return CreateCbxRedemptionResponseDataFromJSONTyped(json, false);
}

export function CreateCbxRedemptionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'redemptionId': json['redemptionId'],
    'duplicate': json['duplicate'],
    'baseUnits': json['baseUnits'],
    'chargedCents': json['chargedCents'],
    'discountBps': json['discountBps'],
  };
}

export function CreateCbxRedemptionResponseDataToJSON(value?: CreateCbxRedemptionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'redemptionId': value.redemptionId,
    'duplicate': value.duplicate,
    'baseUnits': value.baseUnits,
    'chargedCents': value.chargedCents,
    'discountBps': value.discountBps,
  };
}

