import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLookbookResponseData,
  CreateLookbookResponseDataFromJSON,
  CreateLookbookResponseDataFromJSONTyped,
  CreateLookbookResponseDataToJSON,
} from './CreateLookbookResponseData.ts';

export interface CreateLookbookResponse {
  data: CreateLookbookResponseData;
}

export function CreateLookbookResponseFromJSON(json: any): CreateLookbookResponse {
  return CreateLookbookResponseFromJSONTyped(json, false);
}

export function CreateLookbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLookbookResponseDataFromJSON(json['data']),
  };
}

export function CreateLookbookResponseToJSON(value?: CreateLookbookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLookbookResponseDataToJSON(value.data),
  };
}

