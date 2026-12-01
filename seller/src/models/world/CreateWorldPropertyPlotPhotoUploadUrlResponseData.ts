import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPropertyPlotPhotoUploadUrlResponseData {
  uploadUrl: string;
  publicUrl: string;
  buildKey: string;
}

export function CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSON(json: any): CreateWorldPropertyPlotPhotoUploadUrlResponseData {
  return CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotPhotoUploadUrlResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'uploadUrl': json['uploadUrl'],
    'publicUrl': json['publicUrl'],
    'buildKey': json['buildKey'],
  };
}

export function CreateWorldPropertyPlotPhotoUploadUrlResponseDataToJSON(value?: CreateWorldPropertyPlotPhotoUploadUrlResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'uploadUrl': value.uploadUrl,
    'publicUrl': value.publicUrl,
    'buildKey': value.buildKey,
  };
}

