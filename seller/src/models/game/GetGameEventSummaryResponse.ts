import { exists, mapValues } from '../../runtime.ts';
import {
  GetGameEventSummaryResponseData,
  GetGameEventSummaryResponseDataFromJSON,
  GetGameEventSummaryResponseDataFromJSONTyped,
  GetGameEventSummaryResponseDataToJSON,
} from './GetGameEventSummaryResponseData.ts';

export interface GetGameEventSummaryResponse {
  data: GetGameEventSummaryResponseData;
}

export function GetGameEventSummaryResponseFromJSON(json: any): GetGameEventSummaryResponse {
  return GetGameEventSummaryResponseFromJSONTyped(json, false);
}

export function GetGameEventSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetGameEventSummaryResponseDataFromJSON(json['data']),
  };
}

export function GetGameEventSummaryResponseToJSON(value?: GetGameEventSummaryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetGameEventSummaryResponseDataToJSON(value.data),
  };
}

