import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticTodayResponseChecklist {
  ordersToShip: number;
  unreadMessages: number;
  listingsStaleEnoughToRelist: number;
  draftsWaiting: number;
}

export function GetAnalyticTodayResponseChecklistFromJSON(json: any): GetAnalyticTodayResponseChecklist {
  return GetAnalyticTodayResponseChecklistFromJSONTyped(json, false);
}

export function GetAnalyticTodayResponseChecklistFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticTodayResponseChecklist {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ordersToShip': json['ordersToShip'],
    'unreadMessages': json['unreadMessages'],
    'listingsStaleEnoughToRelist': json['listingsStaleEnoughToRelist'],
    'draftsWaiting': json['draftsWaiting'],
  };
}

export function GetAnalyticTodayResponseChecklistToJSON(value?: GetAnalyticTodayResponseChecklist | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ordersToShip': value.ordersToShip,
    'unreadMessages': value.unreadMessages,
    'listingsStaleEnoughToRelist': value.listingsStaleEnoughToRelist,
    'draftsWaiting': value.draftsWaiting,
  };
}

