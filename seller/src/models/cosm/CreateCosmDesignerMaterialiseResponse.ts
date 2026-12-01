import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerMaterialiseResponseData,
  CreateCosmDesignerMaterialiseResponseDataFromJSON,
  CreateCosmDesignerMaterialiseResponseDataFromJSONTyped,
  CreateCosmDesignerMaterialiseResponseDataToJSON,
} from './CreateCosmDesignerMaterialiseResponseData.ts';

export interface CreateCosmDesignerMaterialiseResponse {
  data: CreateCosmDesignerMaterialiseResponseData;
}

export function CreateCosmDesignerMaterialiseResponseFromJSON(json: any): CreateCosmDesignerMaterialiseResponse {
  return CreateCosmDesignerMaterialiseResponseFromJSONTyped(json, false);
}

export function CreateCosmDesignerMaterialiseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmDesignerMaterialiseResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmDesignerMaterialiseResponseToJSON(value?: CreateCosmDesignerMaterialiseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmDesignerMaterialiseResponseDataToJSON(value.data),
  };
}

