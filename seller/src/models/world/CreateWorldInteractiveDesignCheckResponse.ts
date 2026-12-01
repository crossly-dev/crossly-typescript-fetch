import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveDesignCheckResponseData,
  CreateWorldInteractiveDesignCheckResponseDataFromJSON,
  CreateWorldInteractiveDesignCheckResponseDataFromJSONTyped,
  CreateWorldInteractiveDesignCheckResponseDataToJSON,
} from './CreateWorldInteractiveDesignCheckResponseData.ts';

export interface CreateWorldInteractiveDesignCheckResponse {
  data: CreateWorldInteractiveDesignCheckResponseData;
}

export function CreateWorldInteractiveDesignCheckResponseFromJSON(json: any): CreateWorldInteractiveDesignCheckResponse {
  return CreateWorldInteractiveDesignCheckResponseFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldInteractiveDesignCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldInteractiveDesignCheckResponseToJSON(value?: CreateWorldInteractiveDesignCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldInteractiveDesignCheckResponseDataToJSON(value.data),
  };
}

