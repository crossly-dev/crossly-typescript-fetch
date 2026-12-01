import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateTeamAlertRoutingResponseData,
  UpdateTeamAlertRoutingResponseDataFromJSON,
  UpdateTeamAlertRoutingResponseDataFromJSONTyped,
  UpdateTeamAlertRoutingResponseDataToJSON,
} from './UpdateTeamAlertRoutingResponseData.ts';

export interface UpdateTeamAlertRoutingResponse {
  data: UpdateTeamAlertRoutingResponseData;
}

export function UpdateTeamAlertRoutingResponseFromJSON(json: any): UpdateTeamAlertRoutingResponse {
  return UpdateTeamAlertRoutingResponseFromJSONTyped(json, false);
}

export function UpdateTeamAlertRoutingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamAlertRoutingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateTeamAlertRoutingResponseDataFromJSON(json['data']),
  };
}

export function UpdateTeamAlertRoutingResponseToJSON(value?: UpdateTeamAlertRoutingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateTeamAlertRoutingResponseDataToJSON(value.data),
  };
}

