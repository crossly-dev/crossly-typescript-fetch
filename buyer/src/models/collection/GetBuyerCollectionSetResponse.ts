import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCollectionSetResponseData,
  GetBuyerCollectionSetResponseDataFromJSON,
  GetBuyerCollectionSetResponseDataFromJSONTyped,
  GetBuyerCollectionSetResponseDataToJSON,
} from './GetBuyerCollectionSetResponseData.ts';

export interface GetBuyerCollectionSetResponse {
  data: GetBuyerCollectionSetResponseData;
}

export function GetBuyerCollectionSetResponseFromJSON(json: any): GetBuyerCollectionSetResponse {
  return GetBuyerCollectionSetResponseFromJSONTyped(json, false);
}

export function GetBuyerCollectionSetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionSetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCollectionSetResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCollectionSetResponseToJSON(value?: GetBuyerCollectionSetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCollectionSetResponseDataToJSON(value.data),
  };
}

