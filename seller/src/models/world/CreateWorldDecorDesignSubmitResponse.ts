import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldDecorDesignSubmitResponseData,
  CreateWorldDecorDesignSubmitResponseDataFromJSON,
  CreateWorldDecorDesignSubmitResponseDataFromJSONTyped,
  CreateWorldDecorDesignSubmitResponseDataToJSON,
} from './CreateWorldDecorDesignSubmitResponseData.ts';

export interface CreateWorldDecorDesignSubmitResponse {
  data: CreateWorldDecorDesignSubmitResponseData;
}

export function CreateWorldDecorDesignSubmitResponseFromJSON(json: any): CreateWorldDecorDesignSubmitResponse {
  return CreateWorldDecorDesignSubmitResponseFromJSONTyped(json, false);
}

export function CreateWorldDecorDesignSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorDesignSubmitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldDecorDesignSubmitResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldDecorDesignSubmitResponseToJSON(value?: CreateWorldDecorDesignSubmitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldDecorDesignSubmitResponseDataToJSON(value.data),
  };
}

