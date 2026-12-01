import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldHomeBuilderResponseData,
  UpdateWorldHomeBuilderResponseDataFromJSON,
  UpdateWorldHomeBuilderResponseDataFromJSONTyped,
  UpdateWorldHomeBuilderResponseDataToJSON,
} from './UpdateWorldHomeBuilderResponseData.ts';

export interface UpdateWorldHomeBuilderResponse {
  data: UpdateWorldHomeBuilderResponseData;
}

export function UpdateWorldHomeBuilderResponseFromJSON(json: any): UpdateWorldHomeBuilderResponse {
  return UpdateWorldHomeBuilderResponseFromJSONTyped(json, false);
}

export function UpdateWorldHomeBuilderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeBuilderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldHomeBuilderResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldHomeBuilderResponseToJSON(value?: UpdateWorldHomeBuilderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldHomeBuilderResponseDataToJSON(value.data),
  };
}

