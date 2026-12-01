import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldDecorDesignResponseData,
  CreateWorldDecorDesignResponseDataFromJSON,
  CreateWorldDecorDesignResponseDataFromJSONTyped,
  CreateWorldDecorDesignResponseDataToJSON,
} from './CreateWorldDecorDesignResponseData.ts';

export interface CreateWorldDecorDesignResponse {
  data: CreateWorldDecorDesignResponseData;
}

export function CreateWorldDecorDesignResponseFromJSON(json: any): CreateWorldDecorDesignResponse {
  return CreateWorldDecorDesignResponseFromJSONTyped(json, false);
}

export function CreateWorldDecorDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorDesignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldDecorDesignResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldDecorDesignResponseToJSON(value?: CreateWorldDecorDesignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldDecorDesignResponseDataToJSON(value.data),
  };
}

