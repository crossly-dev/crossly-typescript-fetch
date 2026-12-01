import { exists, mapValues } from '../../runtime.ts';
export interface ListIntegrationQuickbookDocsItem {
  id: string;
  kind: ListIntegrationQuickbookDocsItemKindEnum;
  /**
   * The marketplace (platform id), or null for a COGS journal entry covering every marketplace.
   */
  marketplace?: string | null;
  currency: string;
  /**
   * YYYY-MM-DD: the transaction date in QuickBooks.
   */
  txnDate: string;
  status: ListIntegrationQuickbookDocsItemStatusEnum;
  /**
   * Signed dollars as posted (a Deposit / refund is the amount returned).
   */
  total: number;
  saleCount: number;
  docNumber?: string | null;
  qboId?: string | null;
  /**
   * Opens the transaction in QuickBooks (null until posted).
   */
  qboUrl?: string | null;
  error?: string | null;
  attempts: number;
  postedAt?: string | null;
  updatedAt: string;
}

export enum ListIntegrationQuickbookDocsItemKindEnum {
  SalesReceipt = 'sales_receipt',
  Expense = 'expense',
  RefundReceipt = 'refund_receipt',
  FeeRefund = 'fee_refund',
  JournalEntry = 'journal_entry'
}/**
*/
export enum ListIntegrationQuickbookDocsItemStatusEnum {
  Pending = 'pending',
  Failed = 'failed',
  Posted = 'posted',
  DeletedInQbo = 'deleted_in_qbo'
}

export function ListIntegrationQuickbookDocsItemFromJSON(json: any): ListIntegrationQuickbookDocsItem {
  return ListIntegrationQuickbookDocsItemFromJSONTyped(json, false);
}

export function ListIntegrationQuickbookDocsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationQuickbookDocsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'marketplace': !exists(json, 'marketplace') ? undefined : json['marketplace'],
    'currency': json['currency'],
    'txnDate': json['txnDate'],
    'status': json['status'],
    'total': json['total'],
    'saleCount': json['saleCount'],
    'docNumber': !exists(json, 'docNumber') ? undefined : json['docNumber'],
    'qboId': !exists(json, 'qboId') ? undefined : json['qboId'],
    'qboUrl': !exists(json, 'qboUrl') ? undefined : json['qboUrl'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'attempts': json['attempts'],
    'postedAt': !exists(json, 'postedAt') ? undefined : json['postedAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListIntegrationQuickbookDocsItemToJSON(value?: ListIntegrationQuickbookDocsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'marketplace': value.marketplace,
    'currency': value.currency,
    'txnDate': value.txnDate,
    'status': value.status,
    'total': value.total,
    'saleCount': value.saleCount,
    'docNumber': value.docNumber,
    'qboId': value.qboId,
    'qboUrl': value.qboUrl,
    'error': value.error,
    'attempts': value.attempts,
    'postedAt': value.postedAt,
    'updatedAt': value.updatedAt,
  };
}

