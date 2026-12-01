import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLookbookShareLinkResponseData,
  CreateLookbookShareLinkResponseDataFromJSON,
  CreateLookbookShareLinkResponseDataFromJSONTyped,
  CreateLookbookShareLinkResponseDataToJSON,
} from './CreateLookbookShareLinkResponseData.ts';

export interface CreateLookbookShareLinkResponse {
  data: CreateLookbookShareLinkResponseData;
}

export function CreateLookbookShareLinkResponseFromJSON(json: any): CreateLookbookShareLinkResponse {
  return CreateLookbookShareLinkResponseFromJSONTyped(json, false);
}

export function CreateLookbookShareLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookShareLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLookbookShareLinkResponseDataFromJSON(json['data']),
  };
}

export function CreateLookbookShareLinkResponseToJSON(value?: CreateLookbookShareLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLookbookShareLinkResponseDataToJSON(value.data),
  };
}

