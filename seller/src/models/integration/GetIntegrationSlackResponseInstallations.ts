import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationSlackResponseInstallationsNotify,
  GetIntegrationSlackResponseInstallationsNotifyFromJSON,
  GetIntegrationSlackResponseInstallationsNotifyFromJSONTyped,
  GetIntegrationSlackResponseInstallationsNotifyToJSON,
} from './GetIntegrationSlackResponseInstallationsNotify.ts';

export interface GetIntegrationSlackResponseInstallations {
  id: string;
  teamId: string;
  teamName?: string | null;
  storefrontId: string;
  channelId?: string | null;
  channelName?: string | null;
  notify: GetIntegrationSlackResponseInstallationsNotify;
  status: GetIntegrationSlackResponseInstallationsStatusEnum;
  installedAt: string;
  installedBy?: string | null;
}

export enum GetIntegrationSlackResponseInstallationsStatusEnum {
  Active = 'active',
  Revoked = 'revoked'
}

export function GetIntegrationSlackResponseInstallationsFromJSON(json: any): GetIntegrationSlackResponseInstallations {
  return GetIntegrationSlackResponseInstallationsFromJSONTyped(json, false);
}

export function GetIntegrationSlackResponseInstallationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSlackResponseInstallations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'teamId': json['teamId'],
    'teamName': !exists(json, 'teamName') ? undefined : json['teamName'],
    'storefrontId': json['storefrontId'],
    'channelId': !exists(json, 'channelId') ? undefined : json['channelId'],
    'channelName': !exists(json, 'channelName') ? undefined : json['channelName'],
    'notify': GetIntegrationSlackResponseInstallationsNotifyFromJSON(json['notify']),
    'status': json['status'],
    'installedAt': json['installedAt'],
    'installedBy': !exists(json, 'installedBy') ? undefined : json['installedBy'],
  };
}

export function GetIntegrationSlackResponseInstallationsToJSON(value?: GetIntegrationSlackResponseInstallations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'teamId': value.teamId,
    'teamName': value.teamName,
    'storefrontId': value.storefrontId,
    'channelId': value.channelId,
    'channelName': value.channelName,
    'notify': GetIntegrationSlackResponseInstallationsNotifyToJSON(value.notify),
    'status': value.status,
    'installedAt': value.installedAt,
    'installedBy': value.installedBy,
  };
}

