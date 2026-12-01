import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceOverviewResponseDataExtensionKeptAccounts,
  GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSON,
  GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSONTyped,
  GetDeviceOverviewResponseDataExtensionKeptAccountsToJSON,
} from './GetDeviceOverviewResponseDataExtensionKeptAccounts.ts';
import {
  GetDeviceOverviewResponseDataExtensionProfiles,
  GetDeviceOverviewResponseDataExtensionProfilesFromJSON,
  GetDeviceOverviewResponseDataExtensionProfilesFromJSONTyped,
  GetDeviceOverviewResponseDataExtensionProfilesToJSON,
} from './GetDeviceOverviewResponseDataExtensionProfiles.ts';

export interface GetDeviceOverviewResponseDataExtension {
  latestVersion: string;
  minVersion: string;
  chromeWebStoreUrl: string;
  firefoxAddonsUrl?: string | null;
  /**
   * Some browser sent an extension request in the last 15 minutes.
   */
  online: boolean;
  profiles: Array<GetDeviceOverviewResponseDataExtensionProfiles>;
  keptAccounts: Array<GetDeviceOverviewResponseDataExtensionKeptAccounts>;
}

export function GetDeviceOverviewResponseDataExtensionFromJSON(json: any): GetDeviceOverviewResponseDataExtension {
  return GetDeviceOverviewResponseDataExtensionFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataExtensionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataExtension {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'latestVersion': json['latestVersion'],
    'minVersion': json['minVersion'],
    'chromeWebStoreUrl': json['chromeWebStoreUrl'],
    'firefoxAddonsUrl': !exists(json, 'firefoxAddonsUrl') ? undefined : json['firefoxAddonsUrl'],
    'online': json['online'],
    'profiles': ((json['profiles'] as Array<any>).map(GetDeviceOverviewResponseDataExtensionProfilesFromJSON)),
    'keptAccounts': ((json['keptAccounts'] as Array<any>).map(GetDeviceOverviewResponseDataExtensionKeptAccountsFromJSON)),
  };
}

export function GetDeviceOverviewResponseDataExtensionToJSON(value?: GetDeviceOverviewResponseDataExtension | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'latestVersion': value.latestVersion,
    'minVersion': value.minVersion,
    'chromeWebStoreUrl': value.chromeWebStoreUrl,
    'firefoxAddonsUrl': value.firefoxAddonsUrl,
    'online': value.online,
    'profiles': ((value.profiles as Array<any>).map(GetDeviceOverviewResponseDataExtensionProfilesToJSON)),
    'keptAccounts': ((value.keptAccounts as Array<any>).map(GetDeviceOverviewResponseDataExtensionKeptAccountsToJSON)),
  };
}

