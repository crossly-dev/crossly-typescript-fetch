import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingResponseJobs {
  platform: string;
  jobId: string;
}

export function CreateListingResponseJobsFromJSON(json: any): CreateListingResponseJobs {
  return CreateListingResponseJobsFromJSONTyped(json, false);
}

export function CreateListingResponseJobsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingResponseJobs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'jobId': json['jobId'],
  };
}

export function CreateListingResponseJobsToJSON(value?: CreateListingResponseJobs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'jobId': value.jobId,
  };
}

