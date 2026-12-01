import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingResponseJobs {
  platform: string;
  jobId: string;
  marketplaceId?: string | null;
}

export function UpdateListingResponseJobsFromJSON(json: any): UpdateListingResponseJobs {
  return UpdateListingResponseJobsFromJSONTyped(json, false);
}

export function UpdateListingResponseJobsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingResponseJobs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'jobId': json['jobId'],
    'marketplaceId': !exists(json, 'marketplaceId') ? undefined : json['marketplaceId'],
  };
}

export function UpdateListingResponseJobsToJSON(value?: UpdateListingResponseJobs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'jobId': value.jobId,
    'marketplaceId': value.marketplaceId,
  };
}

