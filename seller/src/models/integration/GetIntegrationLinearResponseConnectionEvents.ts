import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationLinearResponseConnectionEvents {
  connectionLost: boolean;
  publishFailed: boolean;
  automationFailed: boolean;
  lowStock: boolean;
  returnRequested: boolean;
}

export function GetIntegrationLinearResponseConnectionEventsFromJSON(json: any): GetIntegrationLinearResponseConnectionEvents {
  return GetIntegrationLinearResponseConnectionEventsFromJSONTyped(json, false);
}

export function GetIntegrationLinearResponseConnectionEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponseConnectionEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connectionLost': json['connection_lost'],
    'publishFailed': json['publish_failed'],
    'automationFailed': json['automation_failed'],
    'lowStock': json['low_stock'],
    'returnRequested': json['return_requested'],
  };
}

export function GetIntegrationLinearResponseConnectionEventsToJSON(value?: GetIntegrationLinearResponseConnectionEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'connection_lost': value.connectionLost,
    'publish_failed': value.publishFailed,
    'automation_failed': value.automationFailed,
    'low_stock': value.lowStock,
    'return_requested': value.returnRequested,
  };
}

