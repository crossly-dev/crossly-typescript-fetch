export enum ListAutomationSharingScheduleOptionsItemActionsItem {
  Share = 'share',
  Bump = 'bump'
}

export function ListAutomationSharingScheduleOptionsItemActionsItemFromJSON(json: any): ListAutomationSharingScheduleOptionsItemActionsItem {
  return ListAutomationSharingScheduleOptionsItemActionsItemFromJSONTyped(json, false);
}

export function ListAutomationSharingScheduleOptionsItemActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingScheduleOptionsItemActionsItem {
  return json as ListAutomationSharingScheduleOptionsItemActionsItem;
}

export function ListAutomationSharingScheduleOptionsItemActionsItemToJSON(value?: ListAutomationSharingScheduleOptionsItemActionsItem | null): any {
  return value as any;
}

