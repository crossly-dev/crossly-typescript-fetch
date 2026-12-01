export enum GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem {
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

export function GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemFromJSON(json: any): GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem {
  return GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem {
  return json as GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem;
}

export function GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemToJSON(value?: GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem | null): any {
  return value as any;
}

