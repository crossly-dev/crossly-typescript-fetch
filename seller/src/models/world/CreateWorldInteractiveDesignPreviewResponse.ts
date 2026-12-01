import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveDesignPreviewResponseData,
  CreateWorldInteractiveDesignPreviewResponseDataFromJSON,
  CreateWorldInteractiveDesignPreviewResponseDataFromJSONTyped,
  CreateWorldInteractiveDesignPreviewResponseDataToJSON,
} from './CreateWorldInteractiveDesignPreviewResponseData.ts';

export interface CreateWorldInteractiveDesignPreviewResponse {
  data: CreateWorldInteractiveDesignPreviewResponseData;
}

export function CreateWorldInteractiveDesignPreviewResponseFromJSON(json: any): CreateWorldInteractiveDesignPreviewResponse {
  return CreateWorldInteractiveDesignPreviewResponseFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldInteractiveDesignPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldInteractiveDesignPreviewResponseToJSON(value?: CreateWorldInteractiveDesignPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldInteractiveDesignPreviewResponseDataToJSON(value.data),
  };
}

