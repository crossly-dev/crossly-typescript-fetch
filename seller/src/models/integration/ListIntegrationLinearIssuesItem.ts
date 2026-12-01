import { exists, mapValues } from '../../runtime.ts';
export interface ListIntegrationLinearIssuesItem {
  id: string;
  eventKey: string;
  recordType?: string | null;
  recordId?: string | null;
  state: string;
  title: string;
  linearIssueId?: string | null;
  identifier?: string | null;
  url?: string | null;
  occurrences: number;
  createdAt: string;
  resolvedAt?: string | null;
}

export function ListIntegrationLinearIssuesItemFromJSON(json: any): ListIntegrationLinearIssuesItem {
  return ListIntegrationLinearIssuesItemFromJSONTyped(json, false);
}

export function ListIntegrationLinearIssuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationLinearIssuesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'eventKey': json['eventKey'],
    'recordType': !exists(json, 'recordType') ? undefined : json['recordType'],
    'recordId': !exists(json, 'recordId') ? undefined : json['recordId'],
    'state': json['state'],
    'title': json['title'],
    'linearIssueId': !exists(json, 'linearIssueId') ? undefined : json['linearIssueId'],
    'identifier': !exists(json, 'identifier') ? undefined : json['identifier'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'occurrences': json['occurrences'],
    'createdAt': json['createdAt'],
    'resolvedAt': !exists(json, 'resolvedAt') ? undefined : json['resolvedAt'],
  };
}

export function ListIntegrationLinearIssuesItemToJSON(value?: ListIntegrationLinearIssuesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'eventKey': value.eventKey,
    'recordType': value.recordType,
    'recordId': value.recordId,
    'state': value.state,
    'title': value.title,
    'linearIssueId': value.linearIssueId,
    'identifier': value.identifier,
    'url': value.url,
    'occurrences': value.occurrences,
    'createdAt': value.createdAt,
    'resolvedAt': value.resolvedAt,
  };
}

