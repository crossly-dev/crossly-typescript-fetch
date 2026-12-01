export enum GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem {
  Sales = 'sales',
  Listings = 'listings',
  Accounts = 'accounts',
  Automations = 'automations',
  Billing = 'billing',
  Vault = 'vault',
  Business = 'business',
  Rentals = 'rentals',
  Tax = 'tax',
  Growth = 'growth'
}

export function GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemFromJSON(json: any): GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem {
  return GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem {
  return json as GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem;
}

export function GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemToJSON(value?: GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem | null): any {
  return value as any;
}

