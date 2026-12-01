import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationQuickbookTaxCodesItem,
  ListIntegrationQuickbookTaxCodesItemFromJSON,
  ListIntegrationQuickbookTaxCodesItemFromJSONTyped,
  ListIntegrationQuickbookTaxCodesItemToJSON,
} from '../integration/ListIntegrationQuickbookTaxCodesItem.ts';

export interface ListToolboxSalesItem {
  purchaseId: string;
  asset: ListIntegrationQuickbookTaxCodesItem;
  grossCents: number;
  netCents: number;
  authorCents: number;
  status: ListToolboxSalesItemStatusEnum;
  paidAt?: string | null;
}

export enum ListToolboxSalesItemStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Open = 'open',
  Refunded = 'refunded',
  Paid = 'paid',
  Revoked = 'revoked',
  Paying = 'paying'
}

export function ListToolboxSalesItemFromJSON(json: any): ListToolboxSalesItem {
  return ListToolboxSalesItemFromJSONTyped(json, false);
}

export function ListToolboxSalesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxSalesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchaseId': json['purchaseId'],
    'asset': ListIntegrationQuickbookTaxCodesItemFromJSON(json['asset']),
    'grossCents': json['grossCents'],
    'netCents': json['netCents'],
    'authorCents': json['authorCents'],
    'status': json['status'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function ListToolboxSalesItemToJSON(value?: ListToolboxSalesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purchaseId': value.purchaseId,
    'asset': ListIntegrationQuickbookTaxCodesItemToJSON(value.asset),
    'grossCents': value.grossCents,
    'netCents': value.netCents,
    'authorCents': value.authorCents,
    'status': value.status,
    'paidAt': value.paidAt,
  };
}

