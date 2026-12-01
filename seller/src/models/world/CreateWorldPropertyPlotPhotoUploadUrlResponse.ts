import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPropertyPlotPhotoUploadUrlResponseData,
  CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSON,
  CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSONTyped,
  CreateWorldPropertyPlotPhotoUploadUrlResponseDataToJSON,
} from './CreateWorldPropertyPlotPhotoUploadUrlResponseData.ts';

export interface CreateWorldPropertyPlotPhotoUploadUrlResponse {
  data: CreateWorldPropertyPlotPhotoUploadUrlResponseData;
}

export function CreateWorldPropertyPlotPhotoUploadUrlResponseFromJSON(json: any): CreateWorldPropertyPlotPhotoUploadUrlResponse {
  return CreateWorldPropertyPlotPhotoUploadUrlResponseFromJSONTyped(json, false);
}

export function CreateWorldPropertyPlotPhotoUploadUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotPhotoUploadUrlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPropertyPlotPhotoUploadUrlResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPropertyPlotPhotoUploadUrlResponseToJSON(value?: CreateWorldPropertyPlotPhotoUploadUrlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPropertyPlotPhotoUploadUrlResponseDataToJSON(value.data),
  };
}

