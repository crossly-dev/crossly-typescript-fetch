import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePlatformAccountRefreshStatusResponseResults,
  CreatePlatformAccountRefreshStatusResponseResultsFromJSON,
  CreatePlatformAccountRefreshStatusResponseResultsFromJSONTyped,
  CreatePlatformAccountRefreshStatusResponseResultsToJSON,
} from './CreatePlatformAccountRefreshStatusResponseResults.ts';

export interface CreatePlatformAccountRefreshStatusResponse {
  results: Array<CreatePlatformAccountRefreshStatusResponseResults>;
}

export function CreatePlatformAccountRefreshStatusResponseFromJSON(json: any): CreatePlatformAccountRefreshStatusResponse {
  return CreatePlatformAccountRefreshStatusResponseFromJSONTyped(json, false);
}

export function CreatePlatformAccountRefreshStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountRefreshStatusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'results': ((json['results'] as Array<any>).map(CreatePlatformAccountRefreshStatusResponseResultsFromJSON)),
  };
}

export function CreatePlatformAccountRefreshStatusResponseToJSON(value?: CreatePlatformAccountRefreshStatusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'results': ((value.results as Array<any>).map(CreatePlatformAccountRefreshStatusResponseResultsToJSON)),
  };
}

