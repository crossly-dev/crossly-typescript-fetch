import { exists, mapValues } from '../../runtime.ts';
export interface IntegrationResponse2Data {
  queued: boolean;
}

export function IntegrationResponse2DataFromJSON(json: any): IntegrationResponse2Data {
  return IntegrationResponse2DataFromJSONTyped(json, false);
}

export function IntegrationResponse2DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationResponse2Data {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'queued': json['queued'],
  };
}

export function IntegrationResponse2DataToJSON(value?: IntegrationResponse2Data | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'queued': value.queued,
  };
}

