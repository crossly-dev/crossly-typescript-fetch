import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOverviewResponseData,
  GetAnalyticOverviewResponseDataFromJSON,
  GetAnalyticOverviewResponseDataFromJSONTyped,
  GetAnalyticOverviewResponseDataToJSON,
} from './GetAnalyticOverviewResponseData.ts';

export interface GetAnalyticOverviewResponse {
  data: GetAnalyticOverviewResponseData;
}

export function GetAnalyticOverviewResponseFromJSON(json: any): GetAnalyticOverviewResponse {
  return GetAnalyticOverviewResponseFromJSONTyped(json, false);
}

export function GetAnalyticOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticOverviewResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticOverviewResponseToJSON(value?: GetAnalyticOverviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticOverviewResponseDataToJSON(value.data),
  };
}

