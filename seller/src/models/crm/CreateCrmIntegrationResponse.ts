import { exists, mapValues } from '../../runtime.ts';
import {
  ListCrmIntegrationsItem,
  ListCrmIntegrationsItemFromJSON,
  ListCrmIntegrationsItemFromJSONTyped,
  ListCrmIntegrationsItemToJSON,
} from './ListCrmIntegrationsItem.ts';

export interface CreateCrmIntegrationResponse {
  data: ListCrmIntegrationsItem;
}

export function CreateCrmIntegrationResponseFromJSON(json: any): CreateCrmIntegrationResponse {
  return CreateCrmIntegrationResponseFromJSONTyped(json, false);
}

export function CreateCrmIntegrationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCrmIntegrationsItemFromJSON(json['data']),
  };
}

export function CreateCrmIntegrationResponseToJSON(value?: CreateCrmIntegrationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCrmIntegrationsItemToJSON(value.data),
  };
}

