export enum GetAccountNotificationPreferenceResponseChannelsItem {
  Email = 'email',
  Push = 'push',
  InApp = 'inApp'
}

export function GetAccountNotificationPreferenceResponseChannelsItemFromJSON(json: any): GetAccountNotificationPreferenceResponseChannelsItem {
  return GetAccountNotificationPreferenceResponseChannelsItemFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponseChannelsItem {
  return json as GetAccountNotificationPreferenceResponseChannelsItem;
}

export function GetAccountNotificationPreferenceResponseChannelsItemToJSON(value?: GetAccountNotificationPreferenceResponseChannelsItem | null): any {
  return value as any;
}

