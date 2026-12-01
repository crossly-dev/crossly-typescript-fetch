import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontHighlightResponseData,
  CreateStorefrontHighlightResponseDataFromJSON,
  CreateStorefrontHighlightResponseDataFromJSONTyped,
  CreateStorefrontHighlightResponseDataToJSON,
} from './CreateStorefrontHighlightResponseData.ts';

export interface CreateStorefrontHighlightResponse {
  data: CreateStorefrontHighlightResponseData;
}

export function CreateStorefrontHighlightResponseFromJSON(json: any): CreateStorefrontHighlightResponse {
  return CreateStorefrontHighlightResponseFromJSONTyped(json, false);
}

export function CreateStorefrontHighlightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontHighlightResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontHighlightResponseToJSON(value?: CreateStorefrontHighlightResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontHighlightResponseDataToJSON(value.data),
  };
}

