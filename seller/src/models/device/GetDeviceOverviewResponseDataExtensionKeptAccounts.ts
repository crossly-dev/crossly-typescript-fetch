import { exists, mapValues } from '../../runtime.ts';
export interface GetDeviceOverviewResponseDataExtensionKeptAccounts {
  id: string;
  platform: string;
  label?: string | null;
  username?: string | null;
  status: string;
  /**
   * When the browser last sent this account's sign-in.
   */
  lastBrowserPushAt?: string | null;
}

export function GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSON(json: any): GetDeviceOverviewResponseDataExtensionKeptAccounts {
  return GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataExtensionKeptAccounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'username': !exists(json, 'username') ? undefined : json['username'],
    'status': json['status'],
    'lastBrowserPushAt': !exists(json, 'lastBrowserPushAt') ? undefined : json['lastBrowserPushAt'],
  };
}

export function GetDeviceOverviewResponseDataExtensionKeptAccountsToJSON(value?: GetDeviceOverviewResponseDataExtensionKeptAccounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'label': value.label,
    'username': value.username,
    'status': value.status,
    'lastBrowserPushAt': value.lastBrowserPushAt,
  };
}

