import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionLineResponseLines,
  GetProductionLineResponseLinesFromJSON,
  GetProductionLineResponseLinesFromJSONTyped,
  GetProductionLineResponseLinesToJSON,
} from './GetProductionLineResponseLines.ts';

export interface GetProductionLineResponse {
  lines: Array<GetProductionLineResponseLines>;
}

export function GetProductionLineResponseFromJSON(json: any): GetProductionLineResponse {
  return GetProductionLineResponseFromJSONTyped(json, false);
}

export function GetProductionLineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionLineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(GetProductionLineResponseLinesFromJSON)),
  };
}

export function GetProductionLineResponseToJSON(value?: GetProductionLineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(GetProductionLineResponseLinesToJSON)),
  };
}

