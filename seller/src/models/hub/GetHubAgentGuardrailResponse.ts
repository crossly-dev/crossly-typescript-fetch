import { exists, mapValues } from '../../runtime.ts';
import {
  GetHubAgentGuardrailResponseData,
  GetHubAgentGuardrailResponseDataFromJSON,
  GetHubAgentGuardrailResponseDataFromJSONTyped,
  GetHubAgentGuardrailResponseDataToJSON,
} from './GetHubAgentGuardrailResponseData.ts';

export interface GetHubAgentGuardrailResponse {
  data: GetHubAgentGuardrailResponseData;
}

export function GetHubAgentGuardrailResponseFromJSON(json: any): GetHubAgentGuardrailResponse {
  return GetHubAgentGuardrailResponseFromJSONTyped(json, false);
}

export function GetHubAgentGuardrailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubAgentGuardrailResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetHubAgentGuardrailResponseDataFromJSON(json['data']),
  };
}

export function GetHubAgentGuardrailResponseToJSON(value?: GetHubAgentGuardrailResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetHubAgentGuardrailResponseDataToJSON(value.data),
  };
}

