import { exists, mapValues } from '../../runtime.ts';
export interface ListIntegrationSentryLinksItem {
  id: string;
  sentryIssueId: string;
  sentryIssueUrl?: string | null;
  projectSlug?: string | null;
  title?: string | null;
  recordType: ListIntegrationSentryLinksItemRecordTypeEnum;
  recordId: string;
  identifier: string;
  kind: ListIntegrationSentryLinksItemKindEnum;
  note?: string | null;
  issueStatus: string;
  createdBy?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum ListIntegrationSentryLinksItemRecordTypeEnum {
  Listing = 'listing',
  WorkflowRun = 'workflow_run',
  Order = 'order'
}/**
*/
export enum ListIntegrationSentryLinksItemKindEnum {
  Link = 'link',
  Note = 'note'
}

export function ListIntegrationSentryLinksItemFromJSON(json: any): ListIntegrationSentryLinksItem {
  return ListIntegrationSentryLinksItemFromJSONTyped(json, false);
}

export function ListIntegrationSentryLinksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSentryLinksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sentryIssueId': json['sentryIssueId'],
    'sentryIssueUrl': !exists(json, 'sentryIssueUrl') ? undefined : json['sentryIssueUrl'],
    'projectSlug': !exists(json, 'projectSlug') ? undefined : json['projectSlug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'recordType': json['recordType'],
    'recordId': json['recordId'],
    'identifier': json['identifier'],
    'kind': json['kind'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'issueStatus': json['issueStatus'],
    'createdBy': !exists(json, 'createdBy') ? undefined : json['createdBy'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListIntegrationSentryLinksItemToJSON(value?: ListIntegrationSentryLinksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sentryIssueId': value.sentryIssueId,
    'sentryIssueUrl': value.sentryIssueUrl,
    'projectSlug': value.projectSlug,
    'title': value.title,
    'recordType': value.recordType,
    'recordId': value.recordId,
    'identifier': value.identifier,
    'kind': value.kind,
    'note': value.note,
    'issueStatus': value.issueStatus,
    'createdBy': value.createdBy,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

