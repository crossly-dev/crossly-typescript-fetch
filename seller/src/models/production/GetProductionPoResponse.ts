import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateProductionPoResponsePo,
  UpdateProductionPoResponsePoFromJSON,
  UpdateProductionPoResponsePoFromJSONTyped,
  UpdateProductionPoResponsePoToJSON,
} from './UpdateProductionPoResponsePo.ts';

export interface GetProductionPoResponse {
  pos: Array<UpdateProductionPoResponsePo>;
}

export function GetProductionPoResponseFromJSON(json: any): GetProductionPoResponse {
  return GetProductionPoResponseFromJSONTyped(json, false);
}

export function GetProductionPoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionPoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pos': ((json['pos'] as Array<any>).map(UpdateProductionPoResponsePoFromJSON)),
  };
}

export function GetProductionPoResponseToJSON(value?: GetProductionPoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pos': ((value.pos as Array<any>).map(UpdateProductionPoResponsePoToJSON)),
  };
}

