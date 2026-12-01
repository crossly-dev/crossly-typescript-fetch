import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAssistantStatusResponseDataAllowance,
  GetWorldAssistantStatusResponseDataAllowanceFromJSON,
  GetWorldAssistantStatusResponseDataAllowanceFromJSONTyped,
  GetWorldAssistantStatusResponseDataAllowanceToJSON,
} from './GetWorldAssistantStatusResponseDataAllowance.ts';
import {
  GetWorldAssistantStatusResponseDataModels,
  GetWorldAssistantStatusResponseDataModelsFromJSON,
  GetWorldAssistantStatusResponseDataModelsFromJSONTyped,
  GetWorldAssistantStatusResponseDataModelsToJSON,
} from './GetWorldAssistantStatusResponseDataModels.ts';

export interface GetWorldAssistantStatusResponseData {
  /**
   * Crossly's key is configured on this server.
   */
  configured: boolean;
  /**
   * The creator has a usable own AI key (Settings › Integrations › AI › Your personal key).
   */
  ownKey: boolean;
  allowance: GetWorldAssistantStatusResponseDataAllowance;
  models?: GetWorldAssistantStatusResponseDataModels | null;
}

export function GetWorldAssistantStatusResponseDataFromJSON(json: any): GetWorldAssistantStatusResponseData {
  return GetWorldAssistantStatusResponseDataFromJSONTyped(json, false);
}

export function GetWorldAssistantStatusResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAssistantStatusResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'configured': json['configured'],
    'ownKey': json['ownKey'],
    'allowance': GetWorldAssistantStatusResponseDataAllowanceFromJSON(json['allowance']),
    'models': !exists(json, 'models') ? undefined : GetWorldAssistantStatusResponseDataModelsFromJSON(json['models']),
  };
}

export function GetWorldAssistantStatusResponseDataToJSON(value?: GetWorldAssistantStatusResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'configured': value.configured,
    'ownKey': value.ownKey,
    'allowance': GetWorldAssistantStatusResponseDataAllowanceToJSON(value.allowance),
    'models': GetWorldAssistantStatusResponseDataModelsToJSON(value.models),
  };
}

