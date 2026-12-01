import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageVisitorResponseDataDaily {
  day: string;
  viewers: number;
  looks: number;
  inspects: number;
}

export function GetWorldManageVisitorResponseDataDailyFromJSON(json: any): GetWorldManageVisitorResponseDataDaily {
  return GetWorldManageVisitorResponseDataDailyFromJSONTyped(json, false);
}

export function GetWorldManageVisitorResponseDataDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponseDataDaily {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'viewers': json['viewers'],
    'looks': json['looks'],
    'inspects': json['inspects'],
  };
}

export function GetWorldManageVisitorResponseDataDailyToJSON(value?: GetWorldManageVisitorResponseDataDaily | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'viewers': value.viewers,
    'looks': value.looks,
    'inspects': value.inspects,
  };
}

