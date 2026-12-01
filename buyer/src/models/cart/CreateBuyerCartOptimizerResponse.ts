import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCartOptimizerResponseData,
  CreateBuyerCartOptimizerResponseDataFromJSON,
  CreateBuyerCartOptimizerResponseDataFromJSONTyped,
  CreateBuyerCartOptimizerResponseDataToJSON,
} from './CreateBuyerCartOptimizerResponseData.ts';

export interface CreateBuyerCartOptimizerResponse {
  data: CreateBuyerCartOptimizerResponseData;
}

export function CreateBuyerCartOptimizerResponseFromJSON(json: any): CreateBuyerCartOptimizerResponse {
  return CreateBuyerCartOptimizerResponseFromJSONTyped(json, false);
}

export function CreateBuyerCartOptimizerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerCartOptimizerResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerCartOptimizerResponseToJSON(value?: CreateBuyerCartOptimizerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerCartOptimizerResponseDataToJSON(value.data),
  };
}

