import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionEstimateResponseEstimate,
  CreateProductionEstimateResponseEstimateFromJSON,
  CreateProductionEstimateResponseEstimateFromJSONTyped,
  CreateProductionEstimateResponseEstimateToJSON,
} from './CreateProductionEstimateResponseEstimate.ts';

export interface CreateProductionEstimateResponse {
  estimate: CreateProductionEstimateResponseEstimate;
}

export function CreateProductionEstimateResponseFromJSON(json: any): CreateProductionEstimateResponse {
  return CreateProductionEstimateResponseFromJSONTyped(json, false);
}

export function CreateProductionEstimateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionEstimateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'estimate': CreateProductionEstimateResponseEstimateFromJSON(json['estimate']),
  };
}

export function CreateProductionEstimateResponseToJSON(value?: CreateProductionEstimateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'estimate': CreateProductionEstimateResponseEstimateToJSON(value.estimate),
  };
}

