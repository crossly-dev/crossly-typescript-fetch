import { exists, mapValues } from '../../runtime.ts';
export interface CreatePlatformAccountConnectRequest {
  /**
   * Reconnect this EXACT row instead of "whichever archived/needs_reauth
   * row on this platform comes first" — see the parity note on the
   * internal /api/platform-accounts/:platform/connect handler.
   */
  accountId?: string;
}

export function CreatePlatformAccountConnectRequestFromJSON(json: any): CreatePlatformAccountConnectRequest {
  return CreatePlatformAccountConnectRequestFromJSONTyped(json, false);
}

export function CreatePlatformAccountConnectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountConnectRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': !exists(json, 'accountId') ? undefined : json['accountId'],
  };
}

export function CreatePlatformAccountConnectRequestToJSON(value?: CreatePlatformAccountConnectRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
  };
}

