import { exists, mapValues } from '../../runtime.ts';
import {
  GetLookbookDesignResponseData,
  GetLookbookDesignResponseDataFromJSON,
  GetLookbookDesignResponseDataFromJSONTyped,
  GetLookbookDesignResponseDataToJSON,
} from './GetLookbookDesignResponseData.ts';

export interface GetLookbookDesignResponse {
  data: GetLookbookDesignResponseData;
}

export function GetLookbookDesignResponseFromJSON(json: any): GetLookbookDesignResponse {
  return GetLookbookDesignResponseFromJSONTyped(json, false);
}

export function GetLookbookDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLookbookDesignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLookbookDesignResponseDataFromJSON(json['data']),
  };
}

export function GetLookbookDesignResponseToJSON(value?: GetLookbookDesignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLookbookDesignResponseDataToJSON(value.data),
  };
}

