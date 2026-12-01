import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationSharingScheduleOptionsItemActionsItem,
  ListAutomationSharingScheduleOptionsItemActionsItemFromJSON,
  ListAutomationSharingScheduleOptionsItemActionsItemFromJSONTyped,
  ListAutomationSharingScheduleOptionsItemActionsItemToJSON,
} from './ListAutomationSharingScheduleOptionsItemActionsItem.ts';

export interface ListAutomationSharingScheduleOptionsItem {
  platform: string;
  name: string;
  actions: Array<ListAutomationSharingScheduleOptionsItemActionsItem>;
  parties: boolean;
  followBack: boolean;
  returnShare: boolean;
}

export function ListAutomationSharingScheduleOptionsItemFromJSON(json: any): ListAutomationSharingScheduleOptionsItem {
  return ListAutomationSharingScheduleOptionsItemFromJSONTyped(json, false);
}

export function ListAutomationSharingScheduleOptionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingScheduleOptionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'name': json['name'],
    'actions': ((json['actions'] as Array<any>).map(ListAutomationSharingScheduleOptionsItemActionsItemFromJSON)),
    'parties': json['parties'],
    'followBack': json['followBack'],
    'returnShare': json['returnShare'],
  };
}

export function ListAutomationSharingScheduleOptionsItemToJSON(value?: ListAutomationSharingScheduleOptionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'name': value.name,
    'actions': ((value.actions as Array<any>).map(ListAutomationSharingScheduleOptionsItemActionsItemToJSON)),
    'parties': value.parties,
    'followBack': value.followBack,
    'returnShare': value.returnShare,
  };
}

