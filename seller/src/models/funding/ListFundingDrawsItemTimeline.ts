import { exists, mapValues } from '../../runtime.ts';
export interface ListFundingDrawsItemTimeline {
  stage: ListFundingDrawsItemTimelineStageEnum;
  label: string;
  at?: string | null;
  state: ListFundingDrawsItemTimelineStateEnum;
}

export enum ListFundingDrawsItemTimelineStageEnum {
  Disbursed = 'disbursed',
  Requested = 'requested',
  Rejected = 'rejected',
  Reversed = 'reversed',
  Approved = 'approved',
  Spent = 'spent',
  Repaid = 'repaid'
}/**
*/
export enum ListFundingDrawsItemTimelineStateEnum {
  Skipped = 'skipped',
  Current = 'current',
  Upcoming = 'upcoming',
  Done = 'done'
}

export function ListFundingDrawsItemTimelineFromJSON(json: any): ListFundingDrawsItemTimeline {
  return ListFundingDrawsItemTimelineFromJSONTyped(json, false);
}

export function ListFundingDrawsItemTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingDrawsItemTimeline {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stage': json['stage'],
    'label': json['label'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'state': json['state'],
  };
}

export function ListFundingDrawsItemTimelineToJSON(value?: ListFundingDrawsItemTimeline | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stage': value.stage,
    'label': value.label,
    'at': value.at,
    'state': value.state,
  };
}

