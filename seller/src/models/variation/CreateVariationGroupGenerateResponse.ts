import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupGenerateResponseData,
  CreateVariationGroupGenerateResponseDataFromJSON,
  CreateVariationGroupGenerateResponseDataFromJSONTyped,
  CreateVariationGroupGenerateResponseDataToJSON,
} from './CreateVariationGroupGenerateResponseData.ts';

export interface CreateVariationGroupGenerateResponse {
  data: CreateVariationGroupGenerateResponseData;
}

export function CreateVariationGroupGenerateResponseFromJSON(json: any): CreateVariationGroupGenerateResponse {
  return CreateVariationGroupGenerateResponseFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateVariationGroupGenerateResponseDataFromJSON(json['data']),
  };
}

export function CreateVariationGroupGenerateResponseToJSON(value?: CreateVariationGroupGenerateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateVariationGroupGenerateResponseDataToJSON(value.data),
  };
}

