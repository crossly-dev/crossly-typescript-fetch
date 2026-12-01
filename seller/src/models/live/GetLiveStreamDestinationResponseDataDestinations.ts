import { exists, mapValues } from '../../runtime.ts';
export interface GetLiveStreamDestinationResponseDataDestinations {
  /**
   * Sending this show there.
   */
  on: boolean;
  status: GetLiveStreamDestinationResponseDataDestinationsStatusEnum;
  error?: string | null;
  id: string;
  storefrontId: string;
  platform: string;
  label: string;
  rtmpUrl: string;
  /**
   * `••••abcd`: the key itself never leaves the server.
   */
  streamKeyHint: string;
  enabled: boolean;
  lastTestedAt?: string | null;
  lastTestOk?: boolean | null;
  lastTestError?: string | null;
  createdAt: string;
}

export enum GetLiveStreamDestinationResponseDataDestinationsStatusEnum {
  Off = 'off',
  Live = 'live',
  Pending = 'pending',
  Error = 'error',
  Ended = 'ended',
  Unsupported = 'unsupported',
  Waiting = 'waiting'
}

export function GetLiveStreamDestinationResponseDataDestinationsFromJSON(json: any): GetLiveStreamDestinationResponseDataDestinations {
  return GetLiveStreamDestinationResponseDataDestinationsFromJSONTyped(json, false);
}

export function GetLiveStreamDestinationResponseDataDestinationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamDestinationResponseDataDestinations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'on': json['on'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'id': json['id'],
    'storefrontId': json['storefrontId'],
    'platform': json['platform'],
    'label': json['label'],
    'rtmpUrl': json['rtmpUrl'],
    'streamKeyHint': json['streamKeyHint'],
    'enabled': json['enabled'],
    'lastTestedAt': !exists(json, 'lastTestedAt') ? undefined : json['lastTestedAt'],
    'lastTestOk': !exists(json, 'lastTestOk') ? undefined : json['lastTestOk'],
    'lastTestError': !exists(json, 'lastTestError') ? undefined : json['lastTestError'],
    'createdAt': json['createdAt'],
  };
}

export function GetLiveStreamDestinationResponseDataDestinationsToJSON(value?: GetLiveStreamDestinationResponseDataDestinations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'on': value.on,
    'status': value.status,
    'error': value.error,
    'id': value.id,
    'storefrontId': value.storefrontId,
    'platform': value.platform,
    'label': value.label,
    'rtmpUrl': value.rtmpUrl,
    'streamKeyHint': value.streamKeyHint,
    'enabled': value.enabled,
    'lastTestedAt': value.lastTestedAt,
    'lastTestOk': value.lastTestOk,
    'lastTestError': value.lastTestError,
    'createdAt': value.createdAt,
  };
}

