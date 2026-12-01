import { exists, mapValues } from '../../runtime.ts';
export interface GetAccountNotificationPreferenceResponseGroups {
  events: Array<{ [key: string]: any; }>;
  id: string;
  label: string;
  description: string;
}

export function GetAccountNotificationPreferenceResponseGroupsFromJSON(json: any): GetAccountNotificationPreferenceResponseGroups {
  return GetAccountNotificationPreferenceResponseGroupsFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponseGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'events': json['events'],
    'id': json['id'],
    'label': json['label'],
    'description': json['description'],
  };
}

export function GetAccountNotificationPreferenceResponseGroupsToJSON(value?: GetAccountNotificationPreferenceResponseGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'events': value.events,
    'id': value.id,
    'label': value.label,
    'description': value.description,
  };
}

