import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPhotoCleanupResponse {
  jobId: string;
  /**
   * Listings or batch items queued.
   */
  targets: number;
  /**
   * Photos the job will try (the scope applied to each target's photos).
   */
  photos: number;
  ops: Array<string>;
  /**
   * This month's photo edits left on the plan after this job, at most; null = unlimited.
   */
  remainingEdits?: number | null;
}

export function CreateListingPhotoCleanupResponseFromJSON(json: any): CreateListingPhotoCleanupResponse {
  return CreateListingPhotoCleanupResponseFromJSONTyped(json, false);
}

export function CreateListingPhotoCleanupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPhotoCleanupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobId': json['jobId'],
    'targets': json['targets'],
    'photos': json['photos'],
    'ops': json['ops'],
    'remainingEdits': !exists(json, 'remainingEdits') ? undefined : json['remainingEdits'],
  };
}

export function CreateListingPhotoCleanupResponseToJSON(value?: CreateListingPhotoCleanupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jobId': value.jobId,
    'targets': value.targets,
    'photos': value.photos,
    'ops': value.ops,
    'remainingEdits': value.remainingEdits,
  };
}

