import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceSplitResponseDataCurrent,
  GetWorldExperienceSplitResponseDataCurrentFromJSON,
  GetWorldExperienceSplitResponseDataCurrentFromJSONTyped,
  GetWorldExperienceSplitResponseDataCurrentToJSON,
} from './GetWorldExperienceSplitResponseDataCurrent.ts';
import {
  GetWorldExperienceSplitResponseDataHistory,
  GetWorldExperienceSplitResponseDataHistoryFromJSON,
  GetWorldExperienceSplitResponseDataHistoryFromJSONTyped,
  GetWorldExperienceSplitResponseDataHistoryToJSON,
} from './GetWorldExperienceSplitResponseDataHistory.ts';
import {
  GetWorldExperienceSplitResponseDataScheduled,
  GetWorldExperienceSplitResponseDataScheduledFromJSON,
  GetWorldExperienceSplitResponseDataScheduledFromJSONTyped,
  GetWorldExperienceSplitResponseDataScheduledToJSON,
} from './GetWorldExperienceSplitResponseDataScheduled.ts';

export interface GetWorldExperienceSplitResponseData {
  current: GetWorldExperienceSplitResponseDataCurrent;
  scheduled?: GetWorldExperienceSplitResponseDataScheduled | null;
  history: Array<GetWorldExperienceSplitResponseDataHistory>;
}

export function GetWorldExperienceSplitResponseDataFromJSON(json: any): GetWorldExperienceSplitResponseData {
  return GetWorldExperienceSplitResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceSplitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'current': GetWorldExperienceSplitResponseDataCurrentFromJSON(json['current']),
    'scheduled': !exists(json, 'scheduled') ? undefined : GetWorldExperienceSplitResponseDataScheduledFromJSON(json['scheduled']),
    'history': ((json['history'] as Array<any>).map(GetWorldExperienceSplitResponseDataHistoryFromJSON)),
  };
}

export function GetWorldExperienceSplitResponseDataToJSON(value?: GetWorldExperienceSplitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'current': GetWorldExperienceSplitResponseDataCurrentToJSON(value.current),
    'scheduled': GetWorldExperienceSplitResponseDataScheduledToJSON(value.scheduled),
    'history': ((value.history as Array<any>).map(GetWorldExperienceSplitResponseDataHistoryToJSON)),
  };
}

