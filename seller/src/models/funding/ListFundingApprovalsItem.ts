import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingApprovalsItemApprovals,
  ListFundingApprovalsItemApprovalsFromJSON,
  ListFundingApprovalsItemApprovalsFromJSONTyped,
  ListFundingApprovalsItemApprovalsToJSON,
} from './ListFundingApprovalsItemApprovals.ts';
import {
  ListFundingDrawsItemInvoiceFile,
  ListFundingDrawsItemInvoiceFileFromJSON,
  ListFundingDrawsItemInvoiceFileFromJSONTyped,
  ListFundingDrawsItemInvoiceFileToJSON,
} from './ListFundingDrawsItemInvoiceFile.ts';
import {
  ListFundingDrawsItemTimeline,
  ListFundingDrawsItemTimelineFromJSON,
  ListFundingDrawsItemTimelineFromJSONTyped,
  ListFundingDrawsItemTimelineToJSON,
} from './ListFundingDrawsItemTimeline.ts';

export interface ListFundingApprovalsItem {
  approvalsNeeded: number;
  approvals: Array<ListFundingApprovalsItemApprovals>;
  id: string;
  purpose: string;
  channel: string;
  amountCents: number;
  aprBps: number;
  estFeeCents: number;
  dueAt?: string | null;
  supplierName?: string | null;
  invoiceRef?: string | null;
  invoiceUrl?: string | null;
  invoiceFile?: ListFundingDrawsItemInvoiceFile | null;
  paymentRef?: string | null;
  status: string;
  reversedCents: number;
  stage: string;
  stageLabel: string;
  use?: string | null;
  counterpartyUserId?: string | null;
  requestedByUserId?: string | null;
  forMemberUserId?: string | null;
  note?: string | null;
  spentCents: number;
  timeline: Array<ListFundingDrawsItemTimeline>;
  createdAt: string;
}

export function ListFundingApprovalsItemFromJSON(json: any): ListFundingApprovalsItem {
  return ListFundingApprovalsItemFromJSONTyped(json, false);
}

export function ListFundingApprovalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingApprovalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'approvalsNeeded': json['approvalsNeeded'],
    'approvals': ((json['approvals'] as Array<any>).map(ListFundingApprovalsItemApprovalsFromJSON)),
    'id': json['id'],
    'purpose': json['purpose'],
    'channel': json['channel'],
    'amountCents': json['amountCents'],
    'aprBps': json['aprBps'],
    'estFeeCents': json['estFeeCents'],
    'dueAt': !exists(json, 'dueAt') ? undefined : json['dueAt'],
    'supplierName': !exists(json, 'supplierName') ? undefined : json['supplierName'],
    'invoiceRef': !exists(json, 'invoiceRef') ? undefined : json['invoiceRef'],
    'invoiceUrl': !exists(json, 'invoiceUrl') ? undefined : json['invoiceUrl'],
    'invoiceFile': !exists(json, 'invoiceFile') ? undefined : ListFundingDrawsItemInvoiceFileFromJSON(json['invoiceFile']),
    'paymentRef': !exists(json, 'paymentRef') ? undefined : json['paymentRef'],
    'status': json['status'],
    'reversedCents': json['reversedCents'],
    'stage': json['stage'],
    'stageLabel': json['stageLabel'],
    'use': !exists(json, 'use') ? undefined : json['use'],
    'counterpartyUserId': !exists(json, 'counterpartyUserId') ? undefined : json['counterpartyUserId'],
    'requestedByUserId': !exists(json, 'requestedByUserId') ? undefined : json['requestedByUserId'],
    'forMemberUserId': !exists(json, 'forMemberUserId') ? undefined : json['forMemberUserId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'spentCents': json['spentCents'],
    'timeline': ((json['timeline'] as Array<any>).map(ListFundingDrawsItemTimelineFromJSON)),
    'createdAt': json['createdAt'],
  };
}

export function ListFundingApprovalsItemToJSON(value?: ListFundingApprovalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'approvalsNeeded': value.approvalsNeeded,
    'approvals': ((value.approvals as Array<any>).map(ListFundingApprovalsItemApprovalsToJSON)),
    'id': value.id,
    'purpose': value.purpose,
    'channel': value.channel,
    'amountCents': value.amountCents,
    'aprBps': value.aprBps,
    'estFeeCents': value.estFeeCents,
    'dueAt': value.dueAt,
    'supplierName': value.supplierName,
    'invoiceRef': value.invoiceRef,
    'invoiceUrl': value.invoiceUrl,
    'invoiceFile': ListFundingDrawsItemInvoiceFileToJSON(value.invoiceFile),
    'paymentRef': value.paymentRef,
    'status': value.status,
    'reversedCents': value.reversedCents,
    'stage': value.stage,
    'stageLabel': value.stageLabel,
    'use': value.use,
    'counterpartyUserId': value.counterpartyUserId,
    'requestedByUserId': value.requestedByUserId,
    'forMemberUserId': value.forMemberUserId,
    'note': value.note,
    'spentCents': value.spentCents,
    'timeline': ((value.timeline as Array<any>).map(ListFundingDrawsItemTimelineToJSON)),
    'createdAt': value.createdAt,
  };
}

