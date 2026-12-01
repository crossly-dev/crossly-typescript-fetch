import { exists, mapValues } from '../../runtime.ts';
import {
  GetDetectedEventOverviewResponseData,
  GetDetectedEventOverviewResponseDataFromJSON,
  GetDetectedEventOverviewResponseDataFromJSONTyped,
  GetDetectedEventOverviewResponseDataToJSON,
} from './GetDetectedEventOverviewResponseData.ts';

export interface GetDetectedEventOverviewResponse {
  data: GetDetectedEventOverviewResponseData;
}

export function GetDetectedEventOverviewResponseFromJSON(json: any): GetDetectedEventOverviewResponse {
  return GetDetectedEventOverviewResponseFromJSONTyped(json, false);
}

export function GetDetectedEventOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventOverviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDetectedEventOverviewResponseDataFromJSON(json['data']),
  };
}

export function GetDetectedEventOverviewResponseToJSON(value?: GetDetectedEventOverviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDetectedEventOverviewResponseDataToJSON(value.data),
  };
}

