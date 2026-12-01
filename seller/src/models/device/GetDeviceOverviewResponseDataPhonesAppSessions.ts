import { exists, mapValues } from '../../runtime.ts';
export interface GetDeviceOverviewResponseDataPhonesAppSessions {
  id: string;
  device: string;
  location?: string | null;
  lastActiveAt?: string | null;
  isCurrent: boolean;
}

export function GetDeviceOverviewResponseDataPhonesAppSessionsFromJSON(json: any): GetDeviceOverviewResponseDataPhonesAppSessions {
  return GetDeviceOverviewResponseDataPhonesAppSessionsFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataPhonesAppSessionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataPhonesAppSessions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'device': json['device'],
    'location': !exists(json, 'location') ? undefined : json['location'],
    'lastActiveAt': !exists(json, 'lastActiveAt') ? undefined : json['lastActiveAt'],
    'isCurrent': json['isCurrent'],
  };
}

export function GetDeviceOverviewResponseDataPhonesAppSessionsToJSON(value?: GetDeviceOverviewResponseDataPhonesAppSessions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'device': value.device,
    'location': value.location,
    'lastActiveAt': value.lastActiveAt,
    'isCurrent': value.isCurrent,
  };
}

