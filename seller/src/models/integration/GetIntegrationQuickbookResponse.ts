import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationQuickbookResponseData,
  GetIntegrationQuickbookResponseDataFromJSON,
  GetIntegrationQuickbookResponseDataFromJSONTyped,
  GetIntegrationQuickbookResponseDataToJSON,
} from './GetIntegrationQuickbookResponseData.ts';

export interface GetIntegrationQuickbookResponse {
  data: GetIntegrationQuickbookResponseData;
}

export function GetIntegrationQuickbookResponseFromJSON(json: any): GetIntegrationQuickbookResponse {
  return GetIntegrationQuickbookResponseFromJSONTyped(json, false);
}

export function GetIntegrationQuickbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationQuickbookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetIntegrationQuickbookResponseDataFromJSON(json['data']),
  };
}

export function GetIntegrationQuickbookResponseToJSON(value?: GetIntegrationQuickbookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetIntegrationQuickbookResponseDataToJSON(value.data),
  };
}

