import { exists, mapValues } from '../../runtime.ts';
import {
  IntegrationNotionResponseData,
  IntegrationNotionResponseDataFromJSON,
  IntegrationNotionResponseDataFromJSONTyped,
  IntegrationNotionResponseDataToJSON,
} from './IntegrationNotionResponseData.ts';

export interface IntegrationNotionResponse {
  data: IntegrationNotionResponseData;
}

export function IntegrationNotionResponseFromJSON(json: any): IntegrationNotionResponse {
  return IntegrationNotionResponseFromJSONTyped(json, false);
}

export function IntegrationNotionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': IntegrationNotionResponseDataFromJSON(json['data']),
  };
}

export function IntegrationNotionResponseToJSON(value?: IntegrationNotionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': IntegrationNotionResponseDataToJSON(value.data),
  };
}

