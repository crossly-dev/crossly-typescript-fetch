import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationSlackResponseInstallations,
  GetIntegrationSlackResponseInstallationsFromJSON,
  GetIntegrationSlackResponseInstallationsFromJSONTyped,
  GetIntegrationSlackResponseInstallationsToJSON,
} from './GetIntegrationSlackResponseInstallations.ts';

export interface GetIntegrationSlackResponse {
  settingsUrl: string;
  /**
   * False when the deployment has no Slack app credentials: the page shows "not configured".
   */
  configured: boolean;
  storefrontId?: string | null;
  installations: Array<GetIntegrationSlackResponseInstallations>;
}

export function GetIntegrationSlackResponseFromJSON(json: any): GetIntegrationSlackResponse {
  return GetIntegrationSlackResponseFromJSONTyped(json, false);
}

export function GetIntegrationSlackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSlackResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settingsUrl': json['settingsUrl'],
    'configured': json['configured'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'installations': ((json['installations'] as Array<any>).map(GetIntegrationSlackResponseInstallationsFromJSON)),
  };
}

export function GetIntegrationSlackResponseToJSON(value?: GetIntegrationSlackResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'settingsUrl': value.settingsUrl,
    'configured': value.configured,
    'storefrontId': value.storefrontId,
    'installations': ((value.installations as Array<any>).map(GetIntegrationSlackResponseInstallationsToJSON)),
  };
}

