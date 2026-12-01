import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGradingOrderResponseOrderTimeline {
  key: GetVaultMarketGradingOrderResponseOrderTimelineKeyEnum;
  label: string;
  at?: string | null;
  state: GetVaultMarketGradingOrderResponseOrderTimelineStateEnum;
}

export enum GetVaultMarketGradingOrderResponseOrderTimelineKeyEnum {
  Draft = 'draft',
  Grading = 'grading',
  Cancelled = 'cancelled',
  Paid = 'paid',
  Received = 'received',
  Graded = 'graded',
  Returned = 'returned',
  ShippedToGrader = 'shipped_to_grader',
  CardsIn = 'cards_in'
}/**
*/
export enum GetVaultMarketGradingOrderResponseOrderTimelineStateEnum {
  Current = 'current',
  Done = 'done',
  Todo = 'todo'
}

export function GetVaultMarketGradingOrderResponseOrderTimelineFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderTimeline {
  return GetVaultMarketGradingOrderResponseOrderTimelineFromJSONTyped(json, false);
}

export function GetVaultMarketGradingOrderResponseOrderTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderTimeline {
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

export function GetVaultMarketGradingOrderResponseOrderTimelineToJSON(value?: GetVaultMarketGradingOrderResponseOrderTimeline | null): any {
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

