import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerMaterialiseConfirmResponseData,
  CreateCosmDesignerMaterialiseConfirmResponseDataFromJSON,
  CreateCosmDesignerMaterialiseConfirmResponseDataFromJSONTyped,
  CreateCosmDesignerMaterialiseConfirmResponseDataToJSON,
} from './CreateCosmDesignerMaterialiseConfirmResponseData.ts';

export interface CreateCosmDesignerMaterialiseConfirmResponse {
  data: CreateCosmDesignerMaterialiseConfirmResponseData;
}

export function CreateCosmDesignerMaterialiseConfirmResponseFromJSON(json: any): CreateCosmDesignerMaterialiseConfirmResponse {
  return CreateCosmDesignerMaterialiseConfirmResponseFromJSONTyped(json, false);
}

export function CreateCosmDesignerMaterialiseConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmDesignerMaterialiseConfirmResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmDesignerMaterialiseConfirmResponseToJSON(value?: CreateCosmDesignerMaterialiseConfirmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmDesignerMaterialiseConfirmResponseDataToJSON(value.data),
  };
}

