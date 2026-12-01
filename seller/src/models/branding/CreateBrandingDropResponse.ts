import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropResponseData,
  CreateBrandingDropResponseDataFromJSON,
  CreateBrandingDropResponseDataFromJSONTyped,
  CreateBrandingDropResponseDataToJSON,
} from './CreateBrandingDropResponseData.ts';

export interface CreateBrandingDropResponse {
  data: CreateBrandingDropResponseData;
}

export function CreateBrandingDropResponseFromJSON(json: any): CreateBrandingDropResponse {
  return CreateBrandingDropResponseFromJSONTyped(json, false);
}

export function CreateBrandingDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBrandingDropResponseDataFromJSON(json['data']),
  };
}

export function CreateBrandingDropResponseToJSON(value?: CreateBrandingDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBrandingDropResponseDataToJSON(value.data),
  };
}

