import { exists, mapValues } from '../../runtime.ts';
import {
  GetConnectionSettingResponseData,
  GetConnectionSettingResponseDataFromJSON,
  GetConnectionSettingResponseDataFromJSONTyped,
  GetConnectionSettingResponseDataToJSON,
} from './GetConnectionSettingResponseData.ts';

export interface CreateConnectionSettingActionResponseData {
  panel: GetConnectionSettingResponseData;
  result: { [key: string]: any; };
}

export function CreateConnectionSettingActionResponseDataFromJSON(json: any): CreateConnectionSettingActionResponseData {
  return CreateConnectionSettingActionResponseDataFromJSONTyped(json, false);
}

export function CreateConnectionSettingActionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionSettingActionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'panel': GetConnectionSettingResponseDataFromJSON(json['panel']),
    'result': json['result'],
  };
}

export function CreateConnectionSettingActionResponseDataToJSON(value?: CreateConnectionSettingActionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'panel': GetConnectionSettingResponseDataToJSON(value.panel),
    'result': value.result,
  };
}

