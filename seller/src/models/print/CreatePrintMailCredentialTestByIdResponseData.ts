import { exists, mapValues } from '../../runtime.ts';
import {
  ListPrintMailCredentialsItem,
  ListPrintMailCredentialsItemFromJSON,
  ListPrintMailCredentialsItemFromJSONTyped,
  ListPrintMailCredentialsItemToJSON,
} from './ListPrintMailCredentialsItem.ts';

export interface CreatePrintMailCredentialTestByIdResponseData {
  ok: boolean;
  mode?: CreatePrintMailCredentialTestByIdResponseDataModeEnum;
  /**
   * One sanitized line (spec SE4).
   */
  message: string;
  credential: ListPrintMailCredentialsItem;
}

export enum CreatePrintMailCredentialTestByIdResponseDataModeEnum {
  Live = 'live',
  Test = 'test'
}

export function CreatePrintMailCredentialTestByIdResponseDataFromJSON(json: any): CreatePrintMailCredentialTestByIdResponseData {
  return CreatePrintMailCredentialTestByIdResponseDataFromJSONTyped(json, false);
}

export function CreatePrintMailCredentialTestByIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestByIdResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'message': json['message'],
    'credential': ListPrintMailCredentialsItemFromJSON(json['credential']),
  };
}

export function CreatePrintMailCredentialTestByIdResponseDataToJSON(value?: CreatePrintMailCredentialTestByIdResponseData | null): any {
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
    'credential': ListPrintMailCredentialsItemToJSON(value.credential),
  };
}

