import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingResponseWarnings,
  CreateListingResponseWarningsFromJSON,
  CreateListingResponseWarningsFromJSONTyped,
  CreateListingResponseWarningsToJSON,
} from './CreateListingResponseWarnings.ts';
import {
  UpdateListingResponseJobs,
  UpdateListingResponseJobsFromJSON,
  UpdateListingResponseJobsFromJSONTyped,
  UpdateListingResponseJobsToJSON,
} from './UpdateListingResponseJobs.ts';

export interface UpdateListingResponse {
  warnings?: Array<CreateListingResponseWarnings> | null;
  jobs: Array<UpdateListingResponseJobs>;
}

export function UpdateListingResponseFromJSON(json: any): UpdateListingResponse {
  return UpdateListingResponseFromJSONTyped(json, false);
}

export function UpdateListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'warnings': !exists(json, 'warnings') ? undefined : (json['warnings'] === null ? null : (json['warnings'] as Array<any>).map(CreateListingResponseWarningsFromJSON)),
    'jobs': ((json['jobs'] as Array<any>).map(UpdateListingResponseJobsFromJSON)),
  };
}

export function UpdateListingResponseToJSON(value?: UpdateListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'warnings': value.warnings === undefined ? undefined : (value.warnings === null ? null : (value.warnings as Array<any>).map(CreateListingResponseWarningsToJSON)),
    'jobs': ((value.jobs as Array<any>).map(UpdateListingResponseJobsToJSON)),
  };
}

