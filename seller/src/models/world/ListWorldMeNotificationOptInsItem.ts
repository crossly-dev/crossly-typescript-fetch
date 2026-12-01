import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldMeNotificationOptInsItem {
  experienceId: string;
  name: string;
  iconUrl?: string | null;
  updatedAt: string;
}

export function ListWorldMeNotificationOptInsItemFromJSON(json: any): ListWorldMeNotificationOptInsItem {
  return ListWorldMeNotificationOptInsItemFromJSONTyped(json, false);
}

export function ListWorldMeNotificationOptInsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMeNotificationOptInsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'name': json['name'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListWorldMeNotificationOptInsItemToJSON(value?: ListWorldMeNotificationOptInsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'name': value.name,
    'iconUrl': value.iconUrl,
    'updatedAt': value.updatedAt,
  };
}

