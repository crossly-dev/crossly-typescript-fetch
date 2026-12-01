import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropRestockRunResponseData,
  CreateBrandingDropRestockRunResponseDataFromJSON,
  CreateBrandingDropRestockRunResponseDataFromJSONTyped,
  CreateBrandingDropRestockRunResponseDataToJSON,
} from './CreateBrandingDropRestockRunResponseData.ts';

export interface CreateBrandingDropRestockRunResponse {
  data: CreateBrandingDropRestockRunResponseData;
}

export function CreateBrandingDropRestockRunResponseFromJSON(json: any): CreateBrandingDropRestockRunResponse {
  return CreateBrandingDropRestockRunResponseFromJSONTyped(json, false);
}

export function CreateBrandingDropRestockRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropRestockRunResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBrandingDropRestockRunResponseDataFromJSON(json['data']),
  };
}

export function CreateBrandingDropRestockRunResponseToJSON(value?: CreateBrandingDropRestockRunResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBrandingDropRestockRunResponseDataToJSON(value.data),
  };
}

