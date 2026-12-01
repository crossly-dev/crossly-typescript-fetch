import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDesignToolResponseData,
  UpdateDesignToolResponseDataFromJSON,
  UpdateDesignToolResponseDataFromJSONTyped,
  UpdateDesignToolResponseDataToJSON,
} from './UpdateDesignToolResponseData.ts';

export interface UpdateDesignToolResponse {
  data: UpdateDesignToolResponseData;
}

export function UpdateDesignToolResponseFromJSON(json: any): UpdateDesignToolResponse {
  return UpdateDesignToolResponseFromJSONTyped(json, false);
}

export function UpdateDesignToolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDesignToolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateDesignToolResponseDataFromJSON(json['data']),
  };
}

export function UpdateDesignToolResponseToJSON(value?: UpdateDesignToolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateDesignToolResponseDataToJSON(value.data),
  };
}

