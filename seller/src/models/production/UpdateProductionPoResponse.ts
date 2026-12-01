import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateProductionPoResponsePo,
  UpdateProductionPoResponsePoFromJSON,
  UpdateProductionPoResponsePoFromJSONTyped,
  UpdateProductionPoResponsePoToJSON,
} from './UpdateProductionPoResponsePo.ts';

export interface UpdateProductionPoResponse {
  po: UpdateProductionPoResponsePo;
}

export function UpdateProductionPoResponseFromJSON(json: any): UpdateProductionPoResponse {
  return UpdateProductionPoResponseFromJSONTyped(json, false);
}

export function UpdateProductionPoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductionPoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'po': UpdateProductionPoResponsePoFromJSON(json['po']),
  };
}

export function UpdateProductionPoResponseToJSON(value?: UpdateProductionPoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'po': UpdateProductionPoResponsePoToJSON(value.po),
  };
}

