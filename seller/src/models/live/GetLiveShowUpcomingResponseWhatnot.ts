import { exists, mapValues } from '../../runtime.ts';
export interface GetLiveShowUpcomingResponseWhatnot {
  available: boolean;
  reason?: string | null;
}

export function GetLiveShowUpcomingResponseWhatnotFromJSON(json: any): GetLiveShowUpcomingResponseWhatnot {
  return GetLiveShowUpcomingResponseWhatnotFromJSONTyped(json, false);
}

export function GetLiveShowUpcomingResponseWhatnotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveShowUpcomingResponseWhatnot {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetLiveShowUpcomingResponseWhatnotToJSON(value?: GetLiveShowUpcomingResponseWhatnot | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
  };
}

