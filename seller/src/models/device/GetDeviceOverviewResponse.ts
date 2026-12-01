import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceOverviewResponseData,
  GetDeviceOverviewResponseDataFromJSON,
  GetDeviceOverviewResponseDataFromJSONTyped,
  GetDeviceOverviewResponseDataToJSON,
} from './GetDeviceOverviewResponseData.ts';

export interface GetDeviceOverviewResponse {
  data: GetDeviceOverviewResponseData;
}

export function GetDeviceOverviewResponseFromJSON(json: any): GetDeviceOverviewResponse {
  return GetDeviceOverviewResponseFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDeviceOverviewResponseDataFromJSON(json['data']),
  };
}

export function GetDeviceOverviewResponseToJSON(value?: GetDeviceOverviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeviceOverviewResponseDataToJSON(value.data),
  };
}

