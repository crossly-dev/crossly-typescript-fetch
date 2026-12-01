import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationSentryResponseInstallation {
  id: string;
  orgSlug: string;
  /**
   * installed | disconnected | uninstalled
   */
  status: string;
  linkedAt?: string | null;
  lastEventAt?: string | null;
  /**
   * The org's integration settings page in Sentry (where it is uninstalled).
   */
  sentryUrl: string;
}

export function GetIntegrationSentryResponseInstallationFromJSON(json: any): GetIntegrationSentryResponseInstallation {
  return GetIntegrationSentryResponseInstallationFromJSONTyped(json, false);
}

export function GetIntegrationSentryResponseInstallationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSentryResponseInstallation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'orgSlug': json['orgSlug'],
    'status': json['status'],
    'linkedAt': !exists(json, 'linkedAt') ? undefined : json['linkedAt'],
    'lastEventAt': !exists(json, 'lastEventAt') ? undefined : json['lastEventAt'],
    'sentryUrl': json['sentryUrl'],
  };
}

export function GetIntegrationSentryResponseInstallationToJSON(value?: GetIntegrationSentryResponseInstallation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'orgSlug': value.orgSlug,
    'status': value.status,
    'linkedAt': value.linkedAt,
    'lastEventAt': value.lastEventAt,
    'sentryUrl': value.sentryUrl,
  };
}

