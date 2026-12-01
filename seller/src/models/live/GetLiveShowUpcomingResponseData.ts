import { exists, mapValues } from '../../runtime.ts';
export interface GetLiveShowUpcomingResponseData {
  source: GetLiveShowUpcomingResponseDataSourceEnum;
  id: string;
  title: string;
  status: string;
  scheduledAt: string;
  lineupCount: number;
}

export enum GetLiveShowUpcomingResponseDataSourceEnum {
  Whatnot = 'whatnot',
  Crossly = 'crossly'
}

export function GetLiveShowUpcomingResponseDataFromJSON(json: any): GetLiveShowUpcomingResponseData {
  return GetLiveShowUpcomingResponseDataFromJSONTyped(json, false);
}

export function GetLiveShowUpcomingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveShowUpcomingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'id': json['id'],
    'title': json['title'],
    'status': json['status'],
    'scheduledAt': json['scheduledAt'],
    'lineupCount': json['lineupCount'],
  };
}

export function GetLiveShowUpcomingResponseDataToJSON(value?: GetLiveShowUpcomingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'id': value.id,
    'title': value.title,
    'status': value.status,
    'scheduledAt': value.scheduledAt,
    'lineupCount': value.lineupCount,
  };
}

