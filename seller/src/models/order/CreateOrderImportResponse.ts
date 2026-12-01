import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderImportResponseResults,
  CreateOrderImportResponseResultsFromJSON,
  CreateOrderImportResponseResultsFromJSONTyped,
  CreateOrderImportResponseResultsToJSON,
} from './CreateOrderImportResponseResults.ts';

export interface CreateOrderImportResponse {
  results: Array<CreateOrderImportResponseResults>;
}

export function CreateOrderImportResponseFromJSON(json: any): CreateOrderImportResponse {
  return CreateOrderImportResponseFromJSONTyped(json, false);
}

export function CreateOrderImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'results': ((json['results'] as Array<any>).map(CreateOrderImportResponseResultsFromJSON)),
  };
}

export function CreateOrderImportResponseToJSON(value?: CreateOrderImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'results': ((value.results as Array<any>).map(CreateOrderImportResponseResultsToJSON)),
  };
}

