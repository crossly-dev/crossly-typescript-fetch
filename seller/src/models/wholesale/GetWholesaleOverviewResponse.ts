import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleOverviewResponseData,
  GetWholesaleOverviewResponseDataFromJSON,
  GetWholesaleOverviewResponseDataFromJSONTyped,
  GetWholesaleOverviewResponseDataToJSON,
} from './GetWholesaleOverviewResponseData.ts';

export interface GetWholesaleOverviewResponse {
  data: GetWholesaleOverviewResponseData;
}

export function GetWholesaleOverviewResponseFromJSON(json: any): GetWholesaleOverviewResponse {
  return GetWholesaleOverviewResponseFromJSONTyped(json, false);
}

export function GetWholesaleOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleOverviewResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleOverviewResponseToJSON(value?: GetWholesaleOverviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleOverviewResponseDataToJSON(value.data),
  };
}

