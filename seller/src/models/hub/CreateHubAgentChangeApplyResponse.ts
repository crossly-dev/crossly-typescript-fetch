import { exists, mapValues } from '../../runtime.ts';
import {
  CreateHubAgentChangeApplyResponseData,
  CreateHubAgentChangeApplyResponseDataFromJSON,
  CreateHubAgentChangeApplyResponseDataFromJSONTyped,
  CreateHubAgentChangeApplyResponseDataToJSON,
} from './CreateHubAgentChangeApplyResponseData.ts';

export interface CreateHubAgentChangeApplyResponse {
  data: CreateHubAgentChangeApplyResponseData;
}

export function CreateHubAgentChangeApplyResponseFromJSON(json: any): CreateHubAgentChangeApplyResponse {
  return CreateHubAgentChangeApplyResponseFromJSONTyped(json, false);
}

export function CreateHubAgentChangeApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateHubAgentChangeApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateHubAgentChangeApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateHubAgentChangeApplyResponseToJSON(value?: CreateHubAgentChangeApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateHubAgentChangeApplyResponseDataToJSON(value.data),
  };
}

