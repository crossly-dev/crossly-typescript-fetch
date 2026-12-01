import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationLinearIssuesItem,
  ListIntegrationLinearIssuesItemFromJSON,
  ListIntegrationLinearIssuesItemFromJSONTyped,
  ListIntegrationLinearIssuesItemToJSON,
} from './ListIntegrationLinearIssuesItem.ts';

export interface CreateIntegrationLinearIssueResponse {
  issue: ListIntegrationLinearIssuesItem;
}

export function CreateIntegrationLinearIssueResponseFromJSON(json: any): CreateIntegrationLinearIssueResponse {
  return CreateIntegrationLinearIssueResponseFromJSONTyped(json, false);
}

export function CreateIntegrationLinearIssueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationLinearIssueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'issue': ListIntegrationLinearIssuesItemFromJSON(json['issue']),
  };
}

export function CreateIntegrationLinearIssueResponseToJSON(value?: CreateIntegrationLinearIssueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'issue': ListIntegrationLinearIssuesItemToJSON(value.issue),
  };
}

