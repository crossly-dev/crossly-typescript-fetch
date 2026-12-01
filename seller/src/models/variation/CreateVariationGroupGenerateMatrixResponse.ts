import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupGenerateMatrixResponseData,
  CreateVariationGroupGenerateMatrixResponseDataFromJSON,
  CreateVariationGroupGenerateMatrixResponseDataFromJSONTyped,
  CreateVariationGroupGenerateMatrixResponseDataToJSON,
} from './CreateVariationGroupGenerateMatrixResponseData.ts';

export interface CreateVariationGroupGenerateMatrixResponse {
  data: CreateVariationGroupGenerateMatrixResponseData;
}

export function CreateVariationGroupGenerateMatrixResponseFromJSON(json: any): CreateVariationGroupGenerateMatrixResponse {
  return CreateVariationGroupGenerateMatrixResponseFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateMatrixResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateVariationGroupGenerateMatrixResponseDataFromJSON(json['data']),
  };
}

export function CreateVariationGroupGenerateMatrixResponseToJSON(value?: CreateVariationGroupGenerateMatrixResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateVariationGroupGenerateMatrixResponseDataToJSON(value.data),
  };
}

