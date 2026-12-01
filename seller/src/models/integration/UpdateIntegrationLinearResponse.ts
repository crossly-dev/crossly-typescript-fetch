import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateIntegrationLinearResponseConnection,
  UpdateIntegrationLinearResponseConnectionFromJSON,
  UpdateIntegrationLinearResponseConnectionFromJSONTyped,
  UpdateIntegrationLinearResponseConnectionToJSON,
} from './UpdateIntegrationLinearResponseConnection.ts';

export interface UpdateIntegrationLinearResponse {
  connection: UpdateIntegrationLinearResponseConnection;
}

export function UpdateIntegrationLinearResponseFromJSON(json: any): UpdateIntegrationLinearResponse {
  return UpdateIntegrationLinearResponseFromJSONTyped(json, false);
}

export function UpdateIntegrationLinearResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationLinearResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connection': UpdateIntegrationLinearResponseConnectionFromJSON(json['connection']),
  };
}

export function UpdateIntegrationLinearResponseToJSON(value?: UpdateIntegrationLinearResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'connection': UpdateIntegrationLinearResponseConnectionToJSON(value.connection),
  };
}

