import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldParentalChildrenRequestSettings,
  UpdateWorldParentalChildrenRequestSettingsFromJSON,
  UpdateWorldParentalChildrenRequestSettingsFromJSONTyped,
  UpdateWorldParentalChildrenRequestSettingsToJSON,
} from './UpdateWorldParentalChildrenRequestSettings.ts';

export interface UpdateWorldParentalChildrenRequest {
  pin: string;
  settings: UpdateWorldParentalChildrenRequestSettings;
}

export function UpdateWorldParentalChildrenRequestFromJSON(json: any): UpdateWorldParentalChildrenRequest {
  return UpdateWorldParentalChildrenRequestFromJSONTyped(json, false);
}

export function UpdateWorldParentalChildrenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldParentalChildrenRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
    'settings': UpdateWorldParentalChildrenRequestSettingsFromJSON(json['settings']),
  };
}

export function UpdateWorldParentalChildrenRequestToJSON(value?: UpdateWorldParentalChildrenRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pin': value.pin,
    'settings': UpdateWorldParentalChildrenRequestSettingsToJSON(value.settings),
  };
}

