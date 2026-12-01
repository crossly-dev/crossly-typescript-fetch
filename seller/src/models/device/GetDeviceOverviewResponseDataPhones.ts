import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceOverviewResponseDataPhonesAppSessions,
  GetDeviceOverviewResponseDataPhonesAppSessionsFromJSON,
  GetDeviceOverviewResponseDataPhonesAppSessionsFromJSONTyped,
  GetDeviceOverviewResponseDataPhonesAppSessionsToJSON,
} from './GetDeviceOverviewResponseDataPhonesAppSessions.ts';
import {
  GetDeviceOverviewResponseDataPhonesPushTokens,
  GetDeviceOverviewResponseDataPhonesPushTokensFromJSON,
  GetDeviceOverviewResponseDataPhonesPushTokensFromJSONTyped,
  GetDeviceOverviewResponseDataPhonesPushTokensToJSON,
} from './GetDeviceOverviewResponseDataPhonesPushTokens.ts';

export interface GetDeviceOverviewResponseDataPhones {
  /**
   * Where the seller app is installed from (the App Store and Google Play links live there).
   */
  appUrl: string;
  /**
   * That link as a QR code (PNG data URL), to scan with the phone; null when it could not be drawn.
   */
  appQr?: string | null;
  /**
   * Null when Atlas could not be read (the page says so; never "no sessions").
   */
  appSessions?: Array<GetDeviceOverviewResponseDataPhonesAppSessions> | null;
  pushTokens: Array<GetDeviceOverviewResponseDataPhonesPushTokens>;
}

export function GetDeviceOverviewResponseDataPhonesFromJSON(json: any): GetDeviceOverviewResponseDataPhones {
  return GetDeviceOverviewResponseDataPhonesFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataPhonesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataPhones {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appUrl': json['appUrl'],
    'appQr': !exists(json, 'appQr') ? undefined : json['appQr'],
    'appSessions': !exists(json, 'appSessions') ? undefined : (json['appSessions'] === null ? null : (json['appSessions'] as Array<any>).map(GetDeviceOverviewResponseDataPhonesAppSessionsFromJSON)),
    'pushTokens': ((json['pushTokens'] as Array<any>).map(GetDeviceOverviewResponseDataPhonesPushTokensFromJSON)),
  };
}

export function GetDeviceOverviewResponseDataPhonesToJSON(value?: GetDeviceOverviewResponseDataPhones | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appUrl': value.appUrl,
    'appQr': value.appQr,
    'appSessions': value.appSessions === undefined ? undefined : (value.appSessions === null ? null : (value.appSessions as Array<any>).map(GetDeviceOverviewResponseDataPhonesAppSessionsToJSON)),
    'pushTokens': ((value.pushTokens as Array<any>).map(GetDeviceOverviewResponseDataPhonesPushTokensToJSON)),
  };
}

