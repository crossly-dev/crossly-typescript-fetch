import { exists, mapValues } from '../../runtime.ts';
export interface CreatePrintMailCredentialTestResponseData {
  ok: boolean;
  mode?: CreatePrintMailCredentialTestResponseDataModeEnum;
  /**
   * One sanitized line (spec SE4).
   */
  message: string;
}

export enum CreatePrintMailCredentialTestResponseDataModeEnum {
  Live = 'live',
  Test = 'test'
}

export function CreatePrintMailCredentialTestResponseDataFromJSON(json: any): CreatePrintMailCredentialTestResponseData {
  return CreatePrintMailCredentialTestResponseDataFromJSONTyped(json, false);
}

export function CreatePrintMailCredentialTestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'message': json['message'],
  };
}

export function CreatePrintMailCredentialTestResponseDataToJSON(value?: CreatePrintMailCredentialTestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'mode': value.mode,
    'message': value.message,
  };
}

