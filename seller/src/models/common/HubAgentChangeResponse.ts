import { exists, mapValues } from '../../runtime.ts';
import {
  ListHubAgentChangesItem,
  ListHubAgentChangesItemFromJSON,
  ListHubAgentChangesItemFromJSONTyped,
  ListHubAgentChangesItemToJSON,
} from '../hub/ListHubAgentChangesItem.ts';

export interface HubAgentChangeResponse {
  data: ListHubAgentChangesItem;
}

export function HubAgentChangeResponseFromJSON(json: any): HubAgentChangeResponse {
  return HubAgentChangeResponseFromJSONTyped(json, false);
}

export function HubAgentChangeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): HubAgentChangeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListHubAgentChangesItemFromJSON(json['data']),
  };
}

export function HubAgentChangeResponseToJSON(value?: HubAgentChangeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListHubAgentChangesItemToJSON(value.data),
  };
}

