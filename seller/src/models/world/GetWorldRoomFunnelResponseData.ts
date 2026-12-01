import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldRoomFunnelResponseData {
  days: number;
  viewers: number;
  looks: number;
  inspects: number;
  checkouts: number;
  sales: number;
  revenueCents: number;
}

export function GetWorldRoomFunnelResponseDataFromJSON(json: any): GetWorldRoomFunnelResponseData {
  return GetWorldRoomFunnelResponseDataFromJSONTyped(json, false);
}

export function GetWorldRoomFunnelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRoomFunnelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'viewers': json['viewers'],
    'looks': json['looks'],
    'inspects': json['inspects'],
    'checkouts': json['checkouts'],
    'sales': json['sales'],
    'revenueCents': json['revenueCents'],
  };
}

export function GetWorldRoomFunnelResponseDataToJSON(value?: GetWorldRoomFunnelResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'viewers': value.viewers,
    'looks': value.looks,
    'inspects': value.inspects,
    'checkouts': value.checkouts,
    'sales': value.sales,
    'revenueCents': value.revenueCents,
  };
}

