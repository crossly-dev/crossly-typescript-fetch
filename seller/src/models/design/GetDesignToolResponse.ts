import { exists, mapValues } from '../../runtime.ts';
import {
  GetDesignToolResponseData,
  GetDesignToolResponseDataFromJSON,
  GetDesignToolResponseDataFromJSONTyped,
  GetDesignToolResponseDataToJSON,
} from './GetDesignToolResponseData.ts';

export interface GetDesignToolResponse {
  data: GetDesignToolResponseData;
}

export function GetDesignToolResponseFromJSON(json: any): GetDesignToolResponse {
  return GetDesignToolResponseFromJSONTyped(json, false);
}

export function GetDesignToolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDesignToolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDesignToolResponseDataFromJSON(json['data']),
  };
}

export function GetDesignToolResponseToJSON(value?: GetDesignToolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDesignToolResponseDataToJSON(value.data),
  };
}

