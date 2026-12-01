import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamAlertRoutingResponseData,
  GetTeamAlertRoutingResponseDataFromJSON,
  GetTeamAlertRoutingResponseDataFromJSONTyped,
  GetTeamAlertRoutingResponseDataToJSON,
} from './GetTeamAlertRoutingResponseData.ts';

export interface GetTeamAlertRoutingResponse {
  data: GetTeamAlertRoutingResponseData;
}

export function GetTeamAlertRoutingResponseFromJSON(json: any): GetTeamAlertRoutingResponse {
  return GetTeamAlertRoutingResponseFromJSONTyped(json, false);
}

export function GetTeamAlertRoutingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamAlertRoutingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTeamAlertRoutingResponseDataFromJSON(json['data']),
  };
}

export function GetTeamAlertRoutingResponseToJSON(value?: GetTeamAlertRoutingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTeamAlertRoutingResponseDataToJSON(value.data),
  };
}

