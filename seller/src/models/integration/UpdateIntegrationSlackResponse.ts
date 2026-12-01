import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationSlackResponseInstallations,
  GetIntegrationSlackResponseInstallationsFromJSON,
  GetIntegrationSlackResponseInstallationsFromJSONTyped,
  GetIntegrationSlackResponseInstallationsToJSON,
} from './GetIntegrationSlackResponseInstallations.ts';

export interface UpdateIntegrationSlackResponse {
  installation: GetIntegrationSlackResponseInstallations;
}

export function UpdateIntegrationSlackResponseFromJSON(json: any): UpdateIntegrationSlackResponse {
  return UpdateIntegrationSlackResponseFromJSONTyped(json, false);
}

export function UpdateIntegrationSlackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationSlackResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'installation': GetIntegrationSlackResponseInstallationsFromJSON(json['installation']),
  };
}

export function UpdateIntegrationSlackResponseToJSON(value?: UpdateIntegrationSlackResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'installation': GetIntegrationSlackResponseInstallationsToJSON(value.installation),
  };
}

