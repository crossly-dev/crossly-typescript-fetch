import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerGroupBuyShareLinkResponseData,
  GetBuyerGroupBuyShareLinkResponseDataFromJSON,
  GetBuyerGroupBuyShareLinkResponseDataFromJSONTyped,
  GetBuyerGroupBuyShareLinkResponseDataToJSON,
} from './GetBuyerGroupBuyShareLinkResponseData.ts';

export interface GetBuyerGroupBuyShareLinkResponse {
  data: GetBuyerGroupBuyShareLinkResponseData;
}

export function GetBuyerGroupBuyShareLinkResponseFromJSON(json: any): GetBuyerGroupBuyShareLinkResponse {
  return GetBuyerGroupBuyShareLinkResponseFromJSONTyped(json, false);
}

export function GetBuyerGroupBuyShareLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGroupBuyShareLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerGroupBuyShareLinkResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerGroupBuyShareLinkResponseToJSON(value?: GetBuyerGroupBuyShareLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerGroupBuyShareLinkResponseDataToJSON(value.data),
  };
}

