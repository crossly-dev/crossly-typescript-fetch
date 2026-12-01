import { exists, mapValues } from '../../runtime.ts';
import {
  IntegrationResponse2Data,
  IntegrationResponse2DataFromJSON,
  IntegrationResponse2DataFromJSONTyped,
  IntegrationResponse2DataToJSON,
} from './IntegrationResponse2Data.ts';

export interface IntegrationResponse2 {
  data: IntegrationResponse2Data;
}

export function IntegrationResponse2FromJSON(json: any): IntegrationResponse2 {
  return IntegrationResponse2FromJSONTyped(json, false);
}

export function IntegrationResponse2FromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationResponse2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': IntegrationResponse2DataFromJSON(json['data']),
  };
}

export function IntegrationResponse2ToJSON(value?: IntegrationResponse2 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': IntegrationResponse2DataToJSON(value.data),
  };
}

