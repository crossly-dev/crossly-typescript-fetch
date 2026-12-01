import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorItemPreviewResponseData,
  CreateCreatorItemPreviewResponseDataFromJSON,
  CreateCreatorItemPreviewResponseDataFromJSONTyped,
  CreateCreatorItemPreviewResponseDataToJSON,
} from './CreateCreatorItemPreviewResponseData.ts';

export interface CreateCreatorItemPreviewResponse {
  data: CreateCreatorItemPreviewResponseData;
}

export function CreateCreatorItemPreviewResponseFromJSON(json: any): CreateCreatorItemPreviewResponse {
  return CreateCreatorItemPreviewResponseFromJSONTyped(json, false);
}

export function CreateCreatorItemPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCreatorItemPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateCreatorItemPreviewResponseToJSON(value?: CreateCreatorItemPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorItemPreviewResponseDataToJSON(value.data),
  };
}

