import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerBreakResponseDataSpots {
  id: string;
  position: number;
  label: string;
  taken: boolean;
  mine: boolean;
  heldByMe: boolean;
  heldByOther: boolean;
  heldUntil?: string | null;
  buyer?: string | null;
  hits?: string | null;
}

export function GetBuyerBreakResponseDataSpotsFromJSON(json: any): GetBuyerBreakResponseDataSpots {
  return GetBuyerBreakResponseDataSpotsFromJSONTyped(json, false);
}

export function GetBuyerBreakResponseDataSpotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBreakResponseDataSpots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'position': json['position'],
    'label': json['label'],
    'taken': json['taken'],
    'mine': json['mine'],
    'heldByMe': json['heldByMe'],
    'heldByOther': json['heldByOther'],
    'heldUntil': !exists(json, 'heldUntil') ? undefined : json['heldUntil'],
    'buyer': !exists(json, 'buyer') ? undefined : json['buyer'],
    'hits': !exists(json, 'hits') ? undefined : json['hits'],
  };
}

export function GetBuyerBreakResponseDataSpotsToJSON(value?: GetBuyerBreakResponseDataSpots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'position': value.position,
    'label': value.label,
    'taken': value.taken,
    'mine': value.mine,
    'heldByMe': value.heldByMe,
    'heldByOther': value.heldByOther,
    'heldUntil': value.heldUntil,
    'buyer': value.buyer,
    'hits': value.hits,
  };
}

