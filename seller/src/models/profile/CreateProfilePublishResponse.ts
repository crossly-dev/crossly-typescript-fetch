import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProfilePublishResponseData,
  CreateProfilePublishResponseDataFromJSON,
  CreateProfilePublishResponseDataFromJSONTyped,
  CreateProfilePublishResponseDataToJSON,
} from './CreateProfilePublishResponseData.ts';

export interface CreateProfilePublishResponse {
  data: CreateProfilePublishResponseData;
}

export function CreateProfilePublishResponseFromJSON(json: any): CreateProfilePublishResponse {
  return CreateProfilePublishResponseFromJSONTyped(json, false);
}

export function CreateProfilePublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfilePublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateProfilePublishResponseDataFromJSON(json['data']),
  };
}

export function CreateProfilePublishResponseToJSON(value?: CreateProfilePublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateProfilePublishResponseDataToJSON(value.data),
  };
}

