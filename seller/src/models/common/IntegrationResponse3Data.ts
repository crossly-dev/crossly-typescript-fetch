import { exists, mapValues } from '../../runtime.ts';
export interface IntegrationResponse3Data {
  disconnected: boolean;
}

export function IntegrationResponse3DataFromJSON(json: any): IntegrationResponse3Data {
  return IntegrationResponse3DataFromJSONTyped(json, false);
}

export function IntegrationResponse3DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationResponse3Data {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'disconnected': json['disconnected'],
  };
}

export function IntegrationResponse3DataToJSON(value?: IntegrationResponse3Data | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'disconnected': value.disconnected,
  };
}

