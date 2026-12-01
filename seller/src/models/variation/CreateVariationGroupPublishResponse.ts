import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupPublishResponseData,
  CreateVariationGroupPublishResponseDataFromJSON,
  CreateVariationGroupPublishResponseDataFromJSONTyped,
  CreateVariationGroupPublishResponseDataToJSON,
} from './CreateVariationGroupPublishResponseData.ts';

export interface CreateVariationGroupPublishResponse {
  data: CreateVariationGroupPublishResponseData;
}

export function CreateVariationGroupPublishResponseFromJSON(json: any): CreateVariationGroupPublishResponse {
  return CreateVariationGroupPublishResponseFromJSONTyped(json, false);
}

export function CreateVariationGroupPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupPublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateVariationGroupPublishResponseDataFromJSON(json['data']),
  };
}

export function CreateVariationGroupPublishResponseToJSON(value?: CreateVariationGroupPublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateVariationGroupPublishResponseDataToJSON(value.data),
  };
}

