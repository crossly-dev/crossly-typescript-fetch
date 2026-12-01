import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataLaunchStatsTimeline {
  key: GetCreatorCollectionResponseDataLaunchStatsTimelineKeyEnum;
  label: string;
  at?: string | null;
  state: GetCreatorCollectionResponseDataLaunchStatsTimelineStateEnum;
}

export enum GetCreatorCollectionResponseDataLaunchStatsTimelineKeyEnum {
  Draft = 'draft',
  Public = 'public',
  Closed = 'closed',
  Holder = 'holder',
  Deployed = 'deployed'
}/**
*/
export enum GetCreatorCollectionResponseDataLaunchStatsTimelineStateEnum {
  Skipped = 'skipped',
  Current = 'current',
  Upcoming = 'upcoming',
  Done = 'done'
}

export function GetCreatorCollectionResponseDataLaunchStatsTimelineFromJSON(json: any): GetCreatorCollectionResponseDataLaunchStatsTimeline {
  return GetCreatorCollectionResponseDataLaunchStatsTimelineFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataLaunchStatsTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataLaunchStatsTimeline {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'state': json['state'],
  };
}

export function GetCreatorCollectionResponseDataLaunchStatsTimelineToJSON(value?: GetCreatorCollectionResponseDataLaunchStatsTimeline | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'at': value.at,
    'state': value.state,
  };
}

