import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationLinearResponseConnection,
  GetIntegrationLinearResponseConnectionFromJSON,
  GetIntegrationLinearResponseConnectionFromJSONTyped,
  GetIntegrationLinearResponseConnectionToJSON,
} from './GetIntegrationLinearResponseConnection.ts';
import {
  GetIntegrationLinearResponseEventRules,
  GetIntegrationLinearResponseEventRulesFromJSON,
  GetIntegrationLinearResponseEventRulesFromJSONTyped,
  GetIntegrationLinearResponseEventRulesToJSON,
} from './GetIntegrationLinearResponseEventRules.ts';

export interface GetIntegrationLinearResponse {
  settingsUrl: string;
  configured: boolean;
  storefrontId: string;
  connection?: GetIntegrationLinearResponseConnection | null;
  /**
   * The event families Crossly can file, for the toggles.
   */
  eventRules: Array<GetIntegrationLinearResponseEventRules>;
  /**
   * The URLs registered on the Linear OAuth app (shown to operators; not secret).
   */
  callbackUrl: string;
  webhookUrl: string;
}

export function GetIntegrationLinearResponseFromJSON(json: any): GetIntegrationLinearResponse {
  return GetIntegrationLinearResponseFromJSONTyped(json, false);
}

export function GetIntegrationLinearResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settingsUrl': json['settingsUrl'],
    'configured': json['configured'],
    'storefrontId': json['storefrontId'],
    'connection': !exists(json, 'connection') ? undefined : GetIntegrationLinearResponseConnectionFromJSON(json['connection']),
    'eventRules': ((json['eventRules'] as Array<any>).map(GetIntegrationLinearResponseEventRulesFromJSON)),
    'callbackUrl': json['callbackUrl'],
    'webhookUrl': json['webhookUrl'],
  };
}

export function GetIntegrationLinearResponseToJSON(value?: GetIntegrationLinearResponse | null): any {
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
    'connection': GetIntegrationLinearResponseConnectionToJSON(value.connection),
    'eventRules': ((value.eventRules as Array<any>).map(GetIntegrationLinearResponseEventRulesToJSON)),
    'callbackUrl': value.callbackUrl,
    'webhookUrl': value.webhookUrl,
  };
}

