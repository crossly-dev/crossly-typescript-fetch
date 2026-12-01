import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationLinearResponseEventRules {
  key: GetIntegrationLinearResponseEventRulesKeyEnum;
  label: string;
  description: string;
  /**
   * The Crossly events (shared/events/catalog.ts keys) that file it.
   */
  events: Array<string>;
  defaultOn: boolean;
}

export enum GetIntegrationLinearResponseEventRulesKeyEnum {
  ConnectionLost = 'connection_lost',
  PublishFailed = 'publish_failed',
  AutomationFailed = 'automation_failed',
  LowStock = 'low_stock',
  ReturnRequested = 'return_requested'
}

export function GetIntegrationLinearResponseEventRulesFromJSON(json: any): GetIntegrationLinearResponseEventRules {
  return GetIntegrationLinearResponseEventRulesFromJSONTyped(json, false);
}

export function GetIntegrationLinearResponseEventRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponseEventRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'description': json['description'],
    'events': json['events'],
    'defaultOn': json['defaultOn'],
  };
}

export function GetIntegrationLinearResponseEventRulesToJSON(value?: GetIntegrationLinearResponseEventRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'description': value.description,
    'events': value.events,
    'defaultOn': value.defaultOn,
  };
}

