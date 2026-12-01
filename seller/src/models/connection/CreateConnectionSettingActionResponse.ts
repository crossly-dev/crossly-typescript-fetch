import { exists, mapValues } from '../../runtime.ts';
import {
  CreateConnectionSettingActionResponseData,
  CreateConnectionSettingActionResponseDataFromJSON,
  CreateConnectionSettingActionResponseDataFromJSONTyped,
  CreateConnectionSettingActionResponseDataToJSON,
} from './CreateConnectionSettingActionResponseData.ts';

export interface CreateConnectionSettingActionResponse {
  data: CreateConnectionSettingActionResponseData;
}

export function CreateConnectionSettingActionResponseFromJSON(json: any): CreateConnectionSettingActionResponse {
  return CreateConnectionSettingActionResponseFromJSONTyped(json, false);
}

export function CreateConnectionSettingActionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionSettingActionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateConnectionSettingActionResponseDataFromJSON(json['data']),
  };
}

export function CreateConnectionSettingActionResponseToJSON(value?: CreateConnectionSettingActionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateConnectionSettingActionResponseDataToJSON(value.data),
  };
}

