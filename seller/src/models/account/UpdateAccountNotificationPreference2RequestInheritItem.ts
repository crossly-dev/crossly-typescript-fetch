export enum UpdateAccountNotificationPreference2RequestInheritItem {
  QuietHours = 'quietHours',
  Digest = 'digest'
}

export function UpdateAccountNotificationPreference2RequestInheritItemFromJSON(json: any): UpdateAccountNotificationPreference2RequestInheritItem {
  return UpdateAccountNotificationPreference2RequestInheritItemFromJSONTyped(json, false);
}

export function UpdateAccountNotificationPreference2RequestInheritItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAccountNotificationPreference2RequestInheritItem {
  return json as UpdateAccountNotificationPreference2RequestInheritItem;
}

export function UpdateAccountNotificationPreference2RequestInheritItemToJSON(value?: UpdateAccountNotificationPreference2RequestInheritItem | null): any {
  return value as any;
}

