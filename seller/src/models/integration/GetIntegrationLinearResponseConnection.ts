import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationLinearResponseConnectionEvents,
  GetIntegrationLinearResponseConnectionEventsFromJSON,
  GetIntegrationLinearResponseConnectionEventsFromJSONTyped,
  GetIntegrationLinearResponseConnectionEventsToJSON,
} from './GetIntegrationLinearResponseConnectionEvents.ts';
import {
  GetIntegrationLinearResponseConnectionProject,
  GetIntegrationLinearResponseConnectionProjectFromJSON,
  GetIntegrationLinearResponseConnectionProjectFromJSONTyped,
  GetIntegrationLinearResponseConnectionProjectToJSON,
} from './GetIntegrationLinearResponseConnectionProject.ts';
import {
  GetIntegrationLinearResponseConnectionTeam,
  GetIntegrationLinearResponseConnectionTeamFromJSON,
  GetIntegrationLinearResponseConnectionTeamFromJSONTyped,
  GetIntegrationLinearResponseConnectionTeamToJSON,
} from './GetIntegrationLinearResponseConnectionTeam.ts';

export interface GetIntegrationLinearResponseConnection {
  id: string;
  status: string;
  organizationName?: string | null;
  organizationUrlKey?: string | null;
  /**
   * linear.app/<urlKey>, or null when Linear gave no url key.
   */
  workspaceUrl?: string | null;
  team?: GetIntegrationLinearResponseConnectionTeam | null;
  project?: GetIntegrationLinearResponseConnectionProject | null;
  labelIds: Array<string>;
  events: GetIntegrationLinearResponseConnectionEvents;
  scopes: Array<string>;
  openIssues: number;
  lastIssueAt?: string | null;
  lastError?: string | null;
  connectedAt: string;
  updatedAt: string;
}

export function GetIntegrationLinearResponseConnectionFromJSON(json: any): GetIntegrationLinearResponseConnection {
  return GetIntegrationLinearResponseConnectionFromJSONTyped(json, false);
}

export function GetIntegrationLinearResponseConnectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponseConnection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'organizationName': !exists(json, 'organizationName') ? undefined : json['organizationName'],
    'organizationUrlKey': !exists(json, 'organizationUrlKey') ? undefined : json['organizationUrlKey'],
    'workspaceUrl': !exists(json, 'workspaceUrl') ? undefined : json['workspaceUrl'],
    'team': !exists(json, 'team') ? undefined : GetIntegrationLinearResponseConnectionTeamFromJSON(json['team']),
    'project': !exists(json, 'project') ? undefined : GetIntegrationLinearResponseConnectionProjectFromJSON(json['project']),
    'labelIds': json['labelIds'],
    'events': GetIntegrationLinearResponseConnectionEventsFromJSON(json['events']),
    'scopes': json['scopes'],
    'openIssues': json['openIssues'],
    'lastIssueAt': !exists(json, 'lastIssueAt') ? undefined : json['lastIssueAt'],
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'connectedAt': json['connectedAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetIntegrationLinearResponseConnectionToJSON(value?: GetIntegrationLinearResponseConnection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'organizationName': value.organizationName,
    'organizationUrlKey': value.organizationUrlKey,
    'workspaceUrl': value.workspaceUrl,
    'team': GetIntegrationLinearResponseConnectionTeamToJSON(value.team),
    'project': GetIntegrationLinearResponseConnectionProjectToJSON(value.project),
    'labelIds': value.labelIds,
    'events': GetIntegrationLinearResponseConnectionEventsToJSON(value.events),
    'scopes': value.scopes,
    'openIssues': value.openIssues,
    'lastIssueAt': value.lastIssueAt,
    'lastError': value.lastError,
    'connectedAt': value.connectedAt,
    'updatedAt': value.updatedAt,
  };
}

