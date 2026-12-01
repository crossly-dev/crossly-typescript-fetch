import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationQuickbookDocsItem,
  ListIntegrationQuickbookDocsItemFromJSON,
  ListIntegrationQuickbookDocsItemFromJSONTyped,
  ListIntegrationQuickbookDocsItemToJSON,
} from './ListIntegrationQuickbookDocsItem.ts';

export interface CreateIntegrationQuickbookDocRepostResponse {
  data: ListIntegrationQuickbookDocsItem;
}

export function CreateIntegrationQuickbookDocRepostResponseFromJSON(json: any): CreateIntegrationQuickbookDocRepostResponse {
  return CreateIntegrationQuickbookDocRepostResponseFromJSONTyped(json, false);
}

export function CreateIntegrationQuickbookDocRepostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookDocRepostResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListIntegrationQuickbookDocsItemFromJSON(json['data']),
  };
}

export function CreateIntegrationQuickbookDocRepostResponseToJSON(value?: CreateIntegrationQuickbookDocRepostResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListIntegrationQuickbookDocsItemToJSON(value.data),
  };
}

