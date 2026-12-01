import { exists, mapValues } from '../../runtime.ts';
export interface CreateIntegrationLinearIssueRequest {
  recordType: CreateIntegrationLinearIssueRequestRecordTypeEnum;
  recordId: string;
  title?: string;
  description?: string;
  priority?: number;
  teamId?: string;
}

export enum CreateIntegrationLinearIssueRequestRecordTypeEnum {
  Connection = 'connection',
  Listing = 'listing',
  Workflow = 'workflow',
  Order = 'order',
  InventoryItem = 'inventory_item'
}

export function CreateIntegrationLinearIssueRequestFromJSON(json: any): CreateIntegrationLinearIssueRequest {
  return CreateIntegrationLinearIssueRequestFromJSONTyped(json, false);
}

export function CreateIntegrationLinearIssueRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationLinearIssueRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recordType': json['recordType'],
    'recordId': json['recordId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'priority': !exists(json, 'priority') ? undefined : json['priority'],
    'teamId': !exists(json, 'teamId') ? undefined : json['teamId'],
  };
}

export function CreateIntegrationLinearIssueRequestToJSON(value?: CreateIntegrationLinearIssueRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recordType': value.recordType,
    'recordId': value.recordId,
    'title': value.title,
    'description': value.description,
    'priority': value.priority,
    'teamId': value.teamId,
  };
}

