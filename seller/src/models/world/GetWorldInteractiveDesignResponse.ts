import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldInteractiveDesignResponseData,
  GetWorldInteractiveDesignResponseDataFromJSON,
  GetWorldInteractiveDesignResponseDataFromJSONTyped,
  GetWorldInteractiveDesignResponseDataToJSON,
} from './GetWorldInteractiveDesignResponseData.ts';

export interface GetWorldInteractiveDesignResponse {
  data: GetWorldInteractiveDesignResponseData;
}

export function GetWorldInteractiveDesignResponseFromJSON(json: any): GetWorldInteractiveDesignResponse {
  return GetWorldInteractiveDesignResponseFromJSONTyped(json, false);
}

export function GetWorldInteractiveDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldInteractiveDesignResponseDataFromJSON(json['data']),
  };
}

export function GetWorldInteractiveDesignResponseToJSON(value?: GetWorldInteractiveDesignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldInteractiveDesignResponseDataToJSON(value.data),
  };
}

