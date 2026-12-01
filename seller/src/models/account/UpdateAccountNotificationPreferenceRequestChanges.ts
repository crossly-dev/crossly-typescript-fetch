import { exists, mapValues } from '../../runtime.ts';
export interface UpdateAccountNotificationPreferenceRequestChanges {
  eventId: string;
  channel: UpdateAccountNotificationPreferenceRequestChangesChannelEnum;
  on: boolean;
}

export enum UpdateAccountNotificationPreferenceRequestChangesChannelEnum {
  Email = 'email',
  Push = 'push',
  InApp = 'inApp'
}

export function UpdateAccountNotificationPreferenceRequestChangesFromJSON(json: any): UpdateAccountNotificationPreferenceRequestChanges {
  return UpdateAccountNotificationPreferenceRequestChangesFromJSONTyped(json, false);
}

export function UpdateAccountNotificationPreferenceRequestChangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAccountNotificationPreferenceRequestChanges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eventId': json['eventId'],
    'channel': json['channel'],
    'on': json['on'],
  };
}

export function UpdateAccountNotificationPreferenceRequestChangesToJSON(value?: UpdateAccountNotificationPreferenceRequestChanges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eventId': value.eventId,
    'channel': value.channel,
    'on': value.on,
  };
}

