import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerTermResponseData,
  CreateCosmDesignerTermResponseDataFromJSON,
  CreateCosmDesignerTermResponseDataFromJSONTyped,
  CreateCosmDesignerTermResponseDataToJSON,
} from './CreateCosmDesignerTermResponseData.ts';

export interface CreateCosmDesignerTermResponse {
  data: CreateCosmDesignerTermResponseData;
}

export function CreateCosmDesignerTermResponseFromJSON(json: any): CreateCosmDesignerTermResponse {
  return CreateCosmDesignerTermResponseFromJSONTyped(json, false);
}

export function CreateCosmDesignerTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmDesignerTermResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmDesignerTermResponseToJSON(value?: CreateCosmDesignerTermResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmDesignerTermResponseDataToJSON(value.data),
  };
}

