import { exists, mapValues } from '../../runtime.ts';
import {
  CreateApprovalDecideResponseDataOneOf1Reprice,
  CreateApprovalDecideResponseDataOneOf1RepriceFromJSON,
  CreateApprovalDecideResponseDataOneOf1RepriceFromJSONTyped,
  CreateApprovalDecideResponseDataOneOf1RepriceToJSON,
} from './CreateApprovalDecideResponseDataOneOf1Reprice.ts';
import {
  CreateApprovalDecideResponseDataOneOf2DetectedEvent,
  CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSON,
  CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSONTyped,
  CreateApprovalDecideResponseDataOneOf2DetectedEventToJSON,
} from './CreateApprovalDecideResponseDataOneOf2DetectedEvent.ts';
import {
  CreateApprovalDecideResponseDataOneOfProposed,
  CreateApprovalDecideResponseDataOneOfProposedFromJSON,
  CreateApprovalDecideResponseDataOneOfProposedFromJSONTyped,
  CreateApprovalDecideResponseDataOneOfProposedToJSON,
} from './CreateApprovalDecideResponseDataOneOfProposed.ts';
import {
  CreateApprovalDecideResponseDataOneOfSubject,
  CreateApprovalDecideResponseDataOneOfSubjectFromJSON,
  CreateApprovalDecideResponseDataOneOfSubjectFromJSONTyped,
  CreateApprovalDecideResponseDataOneOfSubjectToJSON,
} from './CreateApprovalDecideResponseDataOneOfSubject.ts';
import {
  ListWorkflowApprovalsItem,
  ListWorkflowApprovalsItemFromJSON,
  ListWorkflowApprovalsItemFromJSONTyped,
  ListWorkflowApprovalsItemToJSON,
} from '../workflow/ListWorkflowApprovalsItem.ts';

export interface CreateApprovalDecideResponseData {
  id: string;
  title: string;
  body?: string | null;
  subject: CreateApprovalDecideResponseDataOneOfSubject;
  proposed?: CreateApprovalDecideResponseDataOneOfProposed | null;
  state: CreateApprovalDecideResponseDataStateEnum;
  /**
   * Null while pending.
   */
  outcome?: CreateApprovalDecideResponseDataOutcomeEnum;
  /**
   * The source's own status word (pending, approved, skipped, asked, dismissed, …).
   */
  sourceStatus: string;
  createdAt: string;
  decidedAt?: string | null;
  /**
   * When it stops being decidable (a workflow timeout, a reprice proposal's 3-day TTL); null = never on its own.
   */
  expiresAt?: string | null;
  /**
   * The web path that opens it in the queue (the push / email deep link).
   */
  href: string;
  kind: string;
  workflow?: ListWorkflowApprovalsItem;
  reprice?: CreateApprovalDecideResponseDataOneOf1Reprice;
  detectedEvent?: CreateApprovalDecideResponseDataOneOf2DetectedEvent;
}

export enum CreateApprovalDecideResponseDataStateEnum {
  Pending = 'pending',
  Decided = 'decided'
}/**
*/
export enum CreateApprovalDecideResponseDataOutcomeEnum {
  Expired = 'expired',
  Rejected = 'rejected',
  Approved = 'approved'
}

export function CreateApprovalDecideResponseDataFromJSON(json: any): CreateApprovalDecideResponseData {
  return CreateApprovalDecideResponseDataFromJSONTyped(json, false);
}

export function CreateApprovalDecideResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'subject': CreateApprovalDecideResponseDataOneOfSubjectFromJSON(json['subject']),
    'proposed': !exists(json, 'proposed') ? undefined : CreateApprovalDecideResponseDataOneOfProposedFromJSON(json['proposed']),
    'state': json['state'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'sourceStatus': json['sourceStatus'],
    'createdAt': json['createdAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'href': json['href'],
    'kind': json['kind'],
    'workflow': !exists(json, 'workflow') ? undefined : ListWorkflowApprovalsItemFromJSON(json['workflow']),
    'reprice': !exists(json, 'reprice') ? undefined : CreateApprovalDecideResponseDataOneOf1RepriceFromJSON(json['reprice']),
    'detectedEvent': !exists(json, 'detectedEvent') ? undefined : CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSON(json['detectedEvent']),
  };
}

export function CreateApprovalDecideResponseDataToJSON(value?: CreateApprovalDecideResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'body': value.body,
    'subject': CreateApprovalDecideResponseDataOneOfSubjectToJSON(value.subject),
    'proposed': CreateApprovalDecideResponseDataOneOfProposedToJSON(value.proposed),
    'state': value.state,
    'outcome': value.outcome,
    'sourceStatus': value.sourceStatus,
    'createdAt': value.createdAt,
    'decidedAt': value.decidedAt,
    'expiresAt': value.expiresAt,
    'href': value.href,
    'kind': value.kind,
    'workflow': ListWorkflowApprovalsItemToJSON(value.workflow),
    'reprice': CreateApprovalDecideResponseDataOneOf1RepriceToJSON(value.reprice),
    'detectedEvent': CreateApprovalDecideResponseDataOneOf2DetectedEventToJSON(value.detectedEvent),
  };
}

