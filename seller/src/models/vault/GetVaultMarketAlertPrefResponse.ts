import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketAlertPrefResponseChannels,
  GetVaultMarketAlertPrefResponseChannelsFromJSON,
  GetVaultMarketAlertPrefResponseChannelsFromJSONTyped,
  GetVaultMarketAlertPrefResponseChannelsToJSON,
} from './GetVaultMarketAlertPrefResponseChannels.ts';
import {
  GetVaultMarketAlertPrefResponseKinds,
  GetVaultMarketAlertPrefResponseKindsFromJSON,
  GetVaultMarketAlertPrefResponseKindsFromJSONTyped,
  GetVaultMarketAlertPrefResponseKindsToJSON,
} from './GetVaultMarketAlertPrefResponseKinds.ts';
import {
  GetVaultMarketAlertPrefResponseLocked,
  GetVaultMarketAlertPrefResponseLockedFromJSON,
  GetVaultMarketAlertPrefResponseLockedFromJSONTyped,
  GetVaultMarketAlertPrefResponseLockedToJSON,
} from './GetVaultMarketAlertPrefResponseLocked.ts';
import {
  GetVaultMarketAlertPrefResponseMatrix,
  GetVaultMarketAlertPrefResponseMatrixFromJSON,
  GetVaultMarketAlertPrefResponseMatrixFromJSONTyped,
  GetVaultMarketAlertPrefResponseMatrixToJSON,
} from './GetVaultMarketAlertPrefResponseMatrix.ts';
import {
  GetVaultMarketAlertPrefResponseQuietHours,
  GetVaultMarketAlertPrefResponseQuietHoursFromJSON,
  GetVaultMarketAlertPrefResponseQuietHoursFromJSONTyped,
  GetVaultMarketAlertPrefResponseQuietHoursToJSON,
} from './GetVaultMarketAlertPrefResponseQuietHours.ts';
import {
  GetVaultMarketAlertPrefResponseTelegram,
  GetVaultMarketAlertPrefResponseTelegramFromJSON,
  GetVaultMarketAlertPrefResponseTelegramFromJSONTyped,
  GetVaultMarketAlertPrefResponseTelegramToJSON,
} from './GetVaultMarketAlertPrefResponseTelegram.ts';

export interface GetVaultMarketAlertPrefResponse {
  kinds: Array<GetVaultMarketAlertPrefResponseKinds>;
  channels: Array<GetVaultMarketAlertPrefResponseChannels>;
  matrix: GetVaultMarketAlertPrefResponseMatrix;
  /**
   * Switches that cannot be turned off: a critical kind's push.
   */
  locked: Array<GetVaultMarketAlertPrefResponseLocked>;
  quietHours?: GetVaultMarketAlertPrefResponseQuietHours | null;
  quietNow: boolean;
  telegram: GetVaultMarketAlertPrefResponseTelegram;
  pushCapPerDay: number;
  emailDigestHourUtc: number;
  webhookEvent: string;
}

export function GetVaultMarketAlertPrefResponseFromJSON(json: any): GetVaultMarketAlertPrefResponse {
  return GetVaultMarketAlertPrefResponseFromJSONTyped(json, false);
}

export function GetVaultMarketAlertPrefResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kinds': ((json['kinds'] as Array<any>).map(GetVaultMarketAlertPrefResponseKindsFromJSON)),
    'channels': ((json['channels'] as Array<any>).map(GetVaultMarketAlertPrefResponseChannelsFromJSON)),
    'matrix': GetVaultMarketAlertPrefResponseMatrixFromJSON(json['matrix']),
    'locked': ((json['locked'] as Array<any>).map(GetVaultMarketAlertPrefResponseLockedFromJSON)),
    'quietHours': !exists(json, 'quietHours') ? undefined : GetVaultMarketAlertPrefResponseQuietHoursFromJSON(json['quietHours']),
    'quietNow': json['quietNow'],
    'telegram': GetVaultMarketAlertPrefResponseTelegramFromJSON(json['telegram']),
    'pushCapPerDay': json['pushCapPerDay'],
    'emailDigestHourUtc': json['emailDigestHourUtc'],
    'webhookEvent': json['webhookEvent'],
  };
}

export function GetVaultMarketAlertPrefResponseToJSON(value?: GetVaultMarketAlertPrefResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kinds': ((value.kinds as Array<any>).map(GetVaultMarketAlertPrefResponseKindsToJSON)),
    'channels': ((value.channels as Array<any>).map(GetVaultMarketAlertPrefResponseChannelsToJSON)),
    'matrix': GetVaultMarketAlertPrefResponseMatrixToJSON(value.matrix),
    'locked': ((value.locked as Array<any>).map(GetVaultMarketAlertPrefResponseLockedToJSON)),
    'quietHours': GetVaultMarketAlertPrefResponseQuietHoursToJSON(value.quietHours),
    'quietNow': value.quietNow,
    'telegram': GetVaultMarketAlertPrefResponseTelegramToJSON(value.telegram),
    'pushCapPerDay': value.pushCapPerDay,
    'emailDigestHourUtc': value.emailDigestHourUtc,
    'webhookEvent': value.webhookEvent,
  };
}

