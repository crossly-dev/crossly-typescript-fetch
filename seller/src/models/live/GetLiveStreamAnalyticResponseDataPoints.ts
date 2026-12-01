import { exists, mapValues } from '../../runtime.ts';
export interface GetLiveStreamAnalyticResponseDataPoints {
  /**
   * Minutes since the show started.
   */
  minute: number;
  /**
   * ISO instant of the minute's start.
   */
  at: string;
  viewers?: number | null;
  salesCents: number;
  orders: number;
  chatMessages: number;
}

export function GetLiveStreamAnalyticResponseDataPointsFromJSON(json: any): GetLiveStreamAnalyticResponseDataPoints {
  return GetLiveStreamAnalyticResponseDataPointsFromJSONTyped(json, false);
}

export function GetLiveStreamAnalyticResponseDataPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponseDataPoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minute': json['minute'],
    'at': json['at'],
    'viewers': !exists(json, 'viewers') ? undefined : json['viewers'],
    'salesCents': json['salesCents'],
    'orders': json['orders'],
    'chatMessages': json['chatMessages'],
  };
}

export function GetLiveStreamAnalyticResponseDataPointsToJSON(value?: GetLiveStreamAnalyticResponseDataPoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minute': value.minute,
    'at': value.at,
    'viewers': value.viewers,
    'salesCents': value.salesCents,
    'orders': value.orders,
    'chatMessages': value.chatMessages,
  };
}

