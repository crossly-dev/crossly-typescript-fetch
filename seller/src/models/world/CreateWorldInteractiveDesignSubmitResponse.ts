import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveDesignSubmitResponseData,
  CreateWorldInteractiveDesignSubmitResponseDataFromJSON,
  CreateWorldInteractiveDesignSubmitResponseDataFromJSONTyped,
  CreateWorldInteractiveDesignSubmitResponseDataToJSON,
} from './CreateWorldInteractiveDesignSubmitResponseData.ts';

export interface CreateWorldInteractiveDesignSubmitResponse {
  data: CreateWorldInteractiveDesignSubmitResponseData;
}

export function CreateWorldInteractiveDesignSubmitResponseFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponse {
  return CreateWorldInteractiveDesignSubmitResponseFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldInteractiveDesignSubmitResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldInteractiveDesignSubmitResponseToJSON(value?: CreateWorldInteractiveDesignSubmitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldInteractiveDesignSubmitResponseDataToJSON(value.data),
  };
}

