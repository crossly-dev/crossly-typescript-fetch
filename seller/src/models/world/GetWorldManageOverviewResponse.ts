import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageOverviewResponseData,
  GetWorldManageOverviewResponseDataFromJSON,
  GetWorldManageOverviewResponseDataFromJSONTyped,
  GetWorldManageOverviewResponseDataToJSON,
} from './GetWorldManageOverviewResponseData.ts';

export interface GetWorldManageOverviewResponse {
  data: GetWorldManageOverviewResponseData;
}

export function GetWorldManageOverviewResponseFromJSON(json: any): GetWorldManageOverviewResponse {
  return GetWorldManageOverviewResponseFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldManageOverviewResponseDataFromJSON(json['data']),
  };
}

export function GetWorldManageOverviewResponseToJSON(value?: GetWorldManageOverviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldManageOverviewResponseDataToJSON(value.data),
  };
}

