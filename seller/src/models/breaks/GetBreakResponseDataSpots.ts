import { exists, mapValues } from '../../runtime.ts';
export interface GetBreakResponseDataSpots {
  buyer?: string | null;
  orderId?: string | null;
  id: string;
  position: number;
  label: string;
  taken: boolean;
  mine: boolean;
  heldByMe: boolean;
  heldByOther: boolean;
  heldUntil?: string | null;
  hits?: string | null;
}

export function GetBreakResponseDataSpotsFromJSON(json: any): GetBreakResponseDataSpots {
  return GetBreakResponseDataSpotsFromJSONTyped(json, false);
}

export function GetBreakResponseDataSpotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponseDataSpots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyer': !exists(json, 'buyer') ? undefined : json['buyer'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'id': json['id'],
    'position': json['position'],
    'label': json['label'],
    'taken': json['taken'],
    'mine': json['mine'],
    'heldByMe': json['heldByMe'],
    'heldByOther': json['heldByOther'],
    'heldUntil': !exists(json, 'heldUntil') ? undefined : json['heldUntil'],
    'hits': !exists(json, 'hits') ? undefined : json['hits'],
  };
}

export function GetBreakResponseDataSpotsToJSON(value?: GetBreakResponseDataSpots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyer': value.buyer,
    'orderId': value.orderId,
    'id': value.id,
    'position': value.position,
    'label': value.label,
    'taken': value.taken,
    'mine': value.mine,
    'heldByMe': value.heldByMe,
    'heldByOther': value.heldByOther,
    'heldUntil': value.heldUntil,
    'hits': value.hits,
  };
}

