import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticItemByListingIdResponseData,
  GetAnalyticItemByListingIdResponseDataFromJSON,
  GetAnalyticItemByListingIdResponseDataFromJSONTyped,
  GetAnalyticItemByListingIdResponseDataToJSON,
} from './GetAnalyticItemByListingIdResponseData.ts';

export interface GetAnalyticItemByListingIdResponse {
  data: GetAnalyticItemByListingIdResponseData;
}

export function GetAnalyticItemByListingIdResponseFromJSON(json: any): GetAnalyticItemByListingIdResponse {
  return GetAnalyticItemByListingIdResponseFromJSONTyped(json, false);
}

export function GetAnalyticItemByListingIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticItemByListingIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticItemByListingIdResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticItemByListingIdResponseToJSON(value?: GetAnalyticItemByListingIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticItemByListingIdResponseDataToJSON(value.data),
  };
}

