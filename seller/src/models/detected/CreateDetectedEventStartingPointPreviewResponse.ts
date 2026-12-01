import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventStartingPointPreviewResponseData,
  CreateDetectedEventStartingPointPreviewResponseDataFromJSON,
  CreateDetectedEventStartingPointPreviewResponseDataFromJSONTyped,
  CreateDetectedEventStartingPointPreviewResponseDataToJSON,
} from './CreateDetectedEventStartingPointPreviewResponseData.ts';

export interface CreateDetectedEventStartingPointPreviewResponse {
  data: CreateDetectedEventStartingPointPreviewResponseData;
}

export function CreateDetectedEventStartingPointPreviewResponseFromJSON(json: any): CreateDetectedEventStartingPointPreviewResponse {
  return CreateDetectedEventStartingPointPreviewResponseFromJSONTyped(json, false);
}

export function CreateDetectedEventStartingPointPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventStartingPointPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDetectedEventStartingPointPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateDetectedEventStartingPointPreviewResponseToJSON(value?: CreateDetectedEventStartingPointPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDetectedEventStartingPointPreviewResponseDataToJSON(value.data),
  };
}

