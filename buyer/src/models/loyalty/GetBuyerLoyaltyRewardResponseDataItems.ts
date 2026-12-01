import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerLoyaltyRewardResponseDataItems {
  id: string;
  perkType: string;
  label: string;
  pointsCost: number;
  left?: number | null;
  canRedeem: boolean;
  why?: string | null;
}

export function GetBuyerLoyaltyRewardResponseDataItemsFromJSON(json: any): GetBuyerLoyaltyRewardResponseDataItems {
  return GetBuyerLoyaltyRewardResponseDataItemsFromJSONTyped(json, false);
}

export function GetBuyerLoyaltyRewardResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLoyaltyRewardResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'perkType': json['perkType'],
    'label': json['label'],
    'pointsCost': json['pointsCost'],
    'left': !exists(json, 'left') ? undefined : json['left'],
    'canRedeem': json['canRedeem'],
    'why': !exists(json, 'why') ? undefined : json['why'],
  };
}

export function GetBuyerLoyaltyRewardResponseDataItemsToJSON(value?: GetBuyerLoyaltyRewardResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'perkType': value.perkType,
    'label': value.label,
    'pointsCost': value.pointsCost,
    'left': value.left,
    'canRedeem': value.canRedeem,
    'why': value.why,
  };
}

