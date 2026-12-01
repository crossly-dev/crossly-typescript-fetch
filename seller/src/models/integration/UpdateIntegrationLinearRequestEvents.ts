import { exists, mapValues } from '../../runtime.ts';
export interface UpdateIntegrationLinearRequestEvents {
  connectionLost?: boolean;
  publishFailed?: boolean;
  automationFailed?: boolean;
  lowStock?: boolean;
  returnRequested?: boolean;
}

export function UpdateIntegrationLinearRequestEventsFromJSON(json: any): UpdateIntegrationLinearRequestEvents {
  return UpdateIntegrationLinearRequestEventsFromJSONTyped(json, false);
}

export function UpdateIntegrationLinearRequestEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationLinearRequestEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connectionLost': !exists(json, 'connection_lost') ? undefined : json['connection_lost'],
    'publishFailed': !exists(json, 'publish_failed') ? undefined : json['publish_failed'],
    'automationFailed': !exists(json, 'automation_failed') ? undefined : json['automation_failed'],
    'lowStock': !exists(json, 'low_stock') ? undefined : json['low_stock'],
    'returnRequested': !exists(json, 'return_requested') ? undefined : json['return_requested'],
  };
}

export function UpdateIntegrationLinearRequestEventsToJSON(value?: UpdateIntegrationLinearRequestEvents | null): any {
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

