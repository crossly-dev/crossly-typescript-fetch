import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageOverviewResponseDataStallsNext,
  GetWorldManageOverviewResponseDataStallsNextFromJSON,
  GetWorldManageOverviewResponseDataStallsNextFromJSONTyped,
  GetWorldManageOverviewResponseDataStallsNextToJSON,
} from './GetWorldManageOverviewResponseDataStallsNext.ts';

export interface GetWorldManageOverviewResponseDataStalls {
  upcoming: number;
  liveNow: number;
  next?: GetWorldManageOverviewResponseDataStallsNext | null;
}

export function GetWorldManageOverviewResponseDataStallsFromJSON(json: any): GetWorldManageOverviewResponseDataStalls {
  return GetWorldManageOverviewResponseDataStallsFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataStallsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataStalls {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'upcoming': json['upcoming'],
    'liveNow': json['liveNow'],
    'next': !exists(json, 'next') ? undefined : GetWorldManageOverviewResponseDataStallsNextFromJSON(json['next']),
  };
}

export function GetWorldManageOverviewResponseDataStallsToJSON(value?: GetWorldManageOverviewResponseDataStalls | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'upcoming': value.upcoming,
    'liveNow': value.liveNow,
    'next': GetWorldManageOverviewResponseDataStallsNextToJSON(value.next),
  };
}

