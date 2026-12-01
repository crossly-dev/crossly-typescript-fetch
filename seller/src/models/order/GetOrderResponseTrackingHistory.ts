import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderResponseTrackingHistory {
  status: string;
  statusDetails?: string | null;
  statusDate?: string | null;
  location?: string | null;
}

export function GetOrderResponseTrackingHistoryFromJSON(json: any): GetOrderResponseTrackingHistory {
  return GetOrderResponseTrackingHistoryFromJSONTyped(json, false);
}

export function GetOrderResponseTrackingHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseTrackingHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'statusDetails': !exists(json, 'statusDetails') ? undefined : json['statusDetails'],
    'statusDate': !exists(json, 'statusDate') ? undefined : json['statusDate'],
    'location': !exists(json, 'location') ? undefined : json['location'],
  };
}

export function GetOrderResponseTrackingHistoryToJSON(value?: GetOrderResponseTrackingHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'statusDetails': value.statusDetails,
    'statusDate': value.statusDate,
    'location': value.location,
  };
}

