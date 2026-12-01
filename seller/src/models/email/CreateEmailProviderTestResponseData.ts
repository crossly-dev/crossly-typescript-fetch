import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmailProviderTestResponseData {
  ok: boolean;
  /**
   * One sanitized line.
   */
  message: string;
  /**
   * Kept for older clients: the same sanitized line when it failed.
   */
  error?: string | null;
}

export function CreateEmailProviderTestResponseDataFromJSON(json: any): CreateEmailProviderTestResponseData {
  return CreateEmailProviderTestResponseDataFromJSONTyped(json, false);
}

export function CreateEmailProviderTestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderTestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'message': json['message'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateEmailProviderTestResponseDataToJSON(value?: CreateEmailProviderTestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'message': value.message,
    'error': value.error,
  };
}

