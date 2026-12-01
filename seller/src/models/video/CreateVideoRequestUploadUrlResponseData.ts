import { exists, mapValues } from '../../runtime.ts';
export interface CreateVideoRequestUploadUrlResponseData {
  uploadUrl: string;
  publicUrl: string;
}

export function CreateVideoRequestUploadUrlResponseDataFromJSON(json: any): CreateVideoRequestUploadUrlResponseData {
  return CreateVideoRequestUploadUrlResponseDataFromJSONTyped(json, false);
}

export function CreateVideoRequestUploadUrlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestUploadUrlResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'uploadUrl': json['uploadUrl'],
    'publicUrl': json['publicUrl'],
  };
}

export function CreateVideoRequestUploadUrlResponseDataToJSON(value?: CreateVideoRequestUploadUrlResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'uploadUrl': value.uploadUrl,
    'publicUrl': value.publicUrl,
  };
}

