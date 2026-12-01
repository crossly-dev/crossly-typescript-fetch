import { exists, mapValues } from '../../runtime.ts';
export interface CreateVideoStudioFinalizeRequest {
  objectKey: string;
  listingId?: string;
  width?: number;
  height?: number;
  jobId?: string;
  credits?: number;
}

export function CreateVideoStudioFinalizeRequestFromJSON(json: any): CreateVideoStudioFinalizeRequest {
  return CreateVideoStudioFinalizeRequestFromJSONTyped(json, false);
}

export function CreateVideoStudioFinalizeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoStudioFinalizeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'objectKey': json['objectKey'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'width': !exists(json, 'width') ? undefined : json['width'],
    'height': !exists(json, 'height') ? undefined : json['height'],
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
    'credits': !exists(json, 'credits') ? undefined : json['credits'],
  };
}

export function CreateVideoStudioFinalizeRequestToJSON(value?: CreateVideoStudioFinalizeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'objectKey': value.objectKey,
    'listingId': value.listingId,
    'width': value.width,
    'height': value.height,
    'jobId': value.jobId,
    'credits': value.credits,
  };
}

