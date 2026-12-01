import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingResponseJobs,
  CreateListingResponseJobsFromJSON,
  CreateListingResponseJobsFromJSONTyped,
  CreateListingResponseJobsToJSON,
} from './CreateListingResponseJobs.ts';

export interface DeleteListingResponse {
  jobs: Array<CreateListingResponseJobs>;
}

export function DeleteListingResponseFromJSON(json: any): DeleteListingResponse {
  return DeleteListingResponseFromJSONTyped(json, false);
}

export function DeleteListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobs': ((json['jobs'] as Array<any>).map(CreateListingResponseJobsFromJSON)),
  };
}

export function DeleteListingResponseToJSON(value?: DeleteListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jobs': ((value.jobs as Array<any>).map(CreateListingResponseJobsToJSON)),
  };
}

