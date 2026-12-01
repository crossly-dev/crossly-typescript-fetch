import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateIntegrationLinearRequestEvents,
  UpdateIntegrationLinearRequestEventsFromJSON,
  UpdateIntegrationLinearRequestEventsFromJSONTyped,
  UpdateIntegrationLinearRequestEventsToJSON,
} from './UpdateIntegrationLinearRequestEvents.ts';

export interface UpdateIntegrationLinearRequest {
  /**
   * The team issues are filed in (null stops automatic issues).
   */
  teamId?: string | null;
  projectId?: string | null;
  labelIds?: Array<string>;
  events?: UpdateIntegrationLinearRequestEvents;
}

export function UpdateIntegrationLinearRequestFromJSON(json: any): UpdateIntegrationLinearRequest {
  return UpdateIntegrationLinearRequestFromJSONTyped(json, false);
}

export function UpdateIntegrationLinearRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationLinearRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'teamId': !exists(json, 'teamId') ? undefined : json['teamId'],
    'projectId': !exists(json, 'projectId') ? undefined : json['projectId'],
    'labelIds': !exists(json, 'labelIds') ? undefined : json['labelIds'],
    'events': !exists(json, 'events') ? undefined : UpdateIntegrationLinearRequestEventsFromJSON(json['events']),
  };
}

export function UpdateIntegrationLinearRequestToJSON(value?: UpdateIntegrationLinearRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'teamId': value.teamId,
    'projectId': value.projectId,
    'labelIds': value.labelIds,
    'events': UpdateIntegrationLinearRequestEventsToJSON(value.events),
  };
}

