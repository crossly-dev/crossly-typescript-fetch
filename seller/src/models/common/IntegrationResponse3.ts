import { exists, mapValues } from '../../runtime.ts';
import {
  IntegrationResponse3Data,
  IntegrationResponse3DataFromJSON,
  IntegrationResponse3DataFromJSONTyped,
  IntegrationResponse3DataToJSON,
} from './IntegrationResponse3Data.ts';

export interface IntegrationResponse3 {
  data: IntegrationResponse3Data;
}

export function IntegrationResponse3FromJSON(json: any): IntegrationResponse3 {
  return IntegrationResponse3FromJSONTyped(json, false);
}

export function IntegrationResponse3FromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationResponse3 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': IntegrationResponse3DataFromJSON(json['data']),
  };
}

export function IntegrationResponse3ToJSON(value?: IntegrationResponse3 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': IntegrationResponse3DataToJSON(value.data),
  };
}

