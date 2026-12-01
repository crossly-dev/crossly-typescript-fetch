import { exists, mapValues } from '../../runtime.ts';
import {
  GetAccountNotificationPreferenceResponseChannelsItem,
  GetAccountNotificationPreferenceResponseChannelsItemFromJSON,
  GetAccountNotificationPreferenceResponseChannelsItemFromJSONTyped,
  GetAccountNotificationPreferenceResponseChannelsItemToJSON,
} from './GetAccountNotificationPreferenceResponseChannelsItem.ts';
import {
  GetAccountNotificationPreferenceResponseGroups,
  GetAccountNotificationPreferenceResponseGroupsFromJSON,
  GetAccountNotificationPreferenceResponseGroupsFromJSONTyped,
  GetAccountNotificationPreferenceResponseGroupsToJSON,
} from './GetAccountNotificationPreferenceResponseGroups.ts';
import {
  GetAccountNotificationPreferenceResponseSchedule,
  GetAccountNotificationPreferenceResponseScheduleFromJSON,
  GetAccountNotificationPreferenceResponseScheduleFromJSONTyped,
  GetAccountNotificationPreferenceResponseScheduleToJSON,
} from './GetAccountNotificationPreferenceResponseSchedule.ts';

export interface GetAccountNotificationPreferenceResponse {
  channels: Array<GetAccountNotificationPreferenceResponseChannelsItem>;
  groups: Array<GetAccountNotificationPreferenceResponseGroups>;
  schedule?: GetAccountNotificationPreferenceResponseSchedule | null;
}

export function GetAccountNotificationPreferenceResponseFromJSON(json: any): GetAccountNotificationPreferenceResponse {
  return GetAccountNotificationPreferenceResponseFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'channels': ((json['channels'] as Array<any>).map(GetAccountNotificationPreferenceResponseChannelsItemFromJSON)),
    'groups': ((json['groups'] as Array<any>).map(GetAccountNotificationPreferenceResponseGroupsFromJSON)),
    'schedule': !exists(json, 'schedule') ? undefined : GetAccountNotificationPreferenceResponseScheduleFromJSON(json['schedule']),
  };
}

export function GetAccountNotificationPreferenceResponseToJSON(value?: GetAccountNotificationPreferenceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'channels': ((value.channels as Array<any>).map(GetAccountNotificationPreferenceResponseChannelsItemToJSON)),
    'groups': ((value.groups as Array<any>).map(GetAccountNotificationPreferenceResponseGroupsToJSON)),
    'schedule': GetAccountNotificationPreferenceResponseScheduleToJSON(value.schedule),
  };
}

