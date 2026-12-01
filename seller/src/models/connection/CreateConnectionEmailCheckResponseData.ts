import { exists, mapValues } from '../../runtime.ts';
export interface CreateConnectionEmailCheckResponseData {
  ok: boolean;
  /**
   * Why it failed, as a code; null when it worked.
   */
  reason?: CreateConnectionEmailCheckResponseDataReasonEnum;
  /**
   * A sentence for the seller.
   */
  message: string;
  /**
   * A scan was asked for (signed in, not paused, not a forwarding address).
   */
  scanQueued: boolean;
}

export enum CreateConnectionEmailCheckResponseDataReasonEnum {
  Timeout = 'timeout',
  Auth = 'auth',
  ProviderUnavailable = 'provider_unavailable',
  NoPassword = 'no_password',
  UnsafeHost = 'unsafe_host',
  Unreachable = 'unreachable',
  Tls = 'tls',
  NoInbox = 'no_inbox'
}

export function CreateConnectionEmailCheckResponseDataFromJSON(json: any): CreateConnectionEmailCheckResponseData {
  return CreateConnectionEmailCheckResponseDataFromJSONTyped(json, false);
}

export function CreateConnectionEmailCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailCheckResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'message': json['message'],
    'scanQueued': json['scanQueued'],
  };
}

export function CreateConnectionEmailCheckResponseDataToJSON(value?: CreateConnectionEmailCheckResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'reason': value.reason,
    'message': value.message,
    'scanQueued': value.scanQueued,
  };
}

