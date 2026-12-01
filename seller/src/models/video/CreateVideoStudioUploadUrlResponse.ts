import { exists, mapValues } from '../../runtime.ts';
export interface CreateVideoStudioUploadUrlResponse {
  /**
   * Presigned R2 PUT. Content-Type `video/mp4` is signed in; the length is not (the render size is unknown).
   */
  uploadUrl: string;
  /**
   * Pass back to finalize. `uploads/<userId>/video/<uuid>.mp4`.
   */
  objectKey: string;
  /**
   * The object's public CDN URL once uploaded.
   */
  publicUrl: string;
  contentType: string;
  /**
   * Epoch milliseconds.
   */
  expiresAt: number;
  /**
   * The largest object finalize accepts.
   */
  maxBytes: number;
}

export function CreateVideoStudioUploadUrlResponseFromJSON(json: any): CreateVideoStudioUploadUrlResponse {
  return CreateVideoStudioUploadUrlResponseFromJSONTyped(json, false);
}

export function CreateVideoStudioUploadUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoStudioUploadUrlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'uploadUrl': json['uploadUrl'],
    'objectKey': json['objectKey'],
    'publicUrl': json['publicUrl'],
    'contentType': json['contentType'],
    'expiresAt': json['expiresAt'],
    'maxBytes': json['maxBytes'],
  };
}

export function CreateVideoStudioUploadUrlResponseToJSON(value?: CreateVideoStudioUploadUrlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'uploadUrl': value.uploadUrl,
    'objectKey': value.objectKey,
    'publicUrl': value.publicUrl,
    'contentType': value.contentType,
    'expiresAt': value.expiresAt,
    'maxBytes': value.maxBytes,
  };
}

