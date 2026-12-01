import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticTodayResponseChecklist,
  GetAnalyticTodayResponseChecklistFromJSON,
  GetAnalyticTodayResponseChecklistFromJSONTyped,
  GetAnalyticTodayResponseChecklistToJSON,
} from './GetAnalyticTodayResponseChecklist.ts';
import {
  GetAnalyticTodayResponseInbox,
  GetAnalyticTodayResponseInboxFromJSON,
  GetAnalyticTodayResponseInboxFromJSONTyped,
  GetAnalyticTodayResponseInboxToJSON,
} from './GetAnalyticTodayResponseInbox.ts';
import {
  GetAnalyticTodayResponseStreak,
  GetAnalyticTodayResponseStreakFromJSON,
  GetAnalyticTodayResponseStreakFromJSONTyped,
  GetAnalyticTodayResponseStreakToJSON,
} from './GetAnalyticTodayResponseStreak.ts';

export interface GetAnalyticTodayResponse {
  checklist: GetAnalyticTodayResponseChecklist;
  streak: GetAnalyticTodayResponseStreak;
  activitySparkline: Array<number>;
  inbox: GetAnalyticTodayResponseInbox;
}

export function GetAnalyticTodayResponseFromJSON(json: any): GetAnalyticTodayResponse {
  return GetAnalyticTodayResponseFromJSONTyped(json, false);
}

export function GetAnalyticTodayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticTodayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'checklist': GetAnalyticTodayResponseChecklistFromJSON(json['checklist']),
    'streak': GetAnalyticTodayResponseStreakFromJSON(json['streak']),
    'activitySparkline': json['activitySparkline'],
    'inbox': GetAnalyticTodayResponseInboxFromJSON(json['inbox']),
  };
}

export function GetAnalyticTodayResponseToJSON(value?: GetAnalyticTodayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'checklist': GetAnalyticTodayResponseChecklistToJSON(value.checklist),
    'streak': GetAnalyticTodayResponseStreakToJSON(value.streak),
    'activitySparkline': value.activitySparkline,
    'inbox': GetAnalyticTodayResponseInboxToJSON(value.inbox),
  };
}

