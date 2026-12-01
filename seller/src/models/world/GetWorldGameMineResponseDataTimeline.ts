import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameMineResponseDataTimeline {
  key: GetWorldGameMineResponseDataTimelineKeyEnum;
  label: string;
  state: GetWorldGameMineResponseDataTimelineStateEnum;
}

export enum GetWorldGameMineResponseDataTimelineKeyEnum {
  Draft = 'draft',
  Live = 'live',
  Archived = 'archived',
  Review = 'review'
}/**
*/
export enum GetWorldGameMineResponseDataTimelineStateEnum {
  Skipped = 'skipped',
  Current = 'current',
  Failed = 'failed',
  Upcoming = 'upcoming',
  Done = 'done'
}

export function GetWorldGameMineResponseDataTimelineFromJSON(json: any): GetWorldGameMineResponseDataTimeline {
  return GetWorldGameMineResponseDataTimelineFromJSONTyped(json, false);
}

export function GetWorldGameMineResponseDataTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataTimeline {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'state': json['state'],
  };
}

export function GetWorldGameMineResponseDataTimelineToJSON(value?: GetWorldGameMineResponseDataTimeline | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'state': value.state,
  };
}

