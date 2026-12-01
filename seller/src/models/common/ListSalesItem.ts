import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderResponseAppShare,
  GetOrderResponseAppShareFromJSON,
  GetOrderResponseAppShareFromJSONTyped,
  GetOrderResponseAppShareToJSON,
} from '../order/GetOrderResponseAppShare.ts';
import {
  ListSalesItemDocuments,
  ListSalesItemDocumentsFromJSON,
  ListSalesItemDocumentsFromJSONTyped,
  ListSalesItemDocumentsToJSON,
} from './ListSalesItemDocuments.ts';

export interface ListSalesItem {
  appShare?: GetOrderResponseAppShare | null;
  id: string;
  userId: string;
  platform: string;
  currency?: string | null;
  storefrontId?: string | null;
  variantId?: string | null;
  netProfit?: string | null;
  shippingCost?: string | null;
  shippingCharged?: string | null;
  inventoryItemId?: string | null;
  listingId?: string | null;
  platformListingId?: string | null;
  platformOrderId?: string | null;
  costOfGoods?: string | null;
  cancelledAt?: Date | null;
  deletedAt?: Date | null;
  orderId?: string | null;
  salePrice?: string | null;
  platformFee?: string | null;
  taxCollected?: string | null;
  feeSource?: string | null;
  detectedBy: string;
  detectedAt: Date;
  documents?: Array<ListSalesItemDocuments> | null;
  refundedAmount?: string | null;
  detailsPending: boolean;
  variantSku?: string | null;
}

export function ListSalesItemFromJSON(json: any): ListSalesItem {
  return ListSalesItemFromJSONTyped(json, false);
}

export function ListSalesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSalesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appShare': !exists(json, 'appShare') ? undefined : GetOrderResponseAppShareFromJSON(json['appShare']),
    'id': json['id'],
    'userId': json['userId'],
    'platform': json['platform'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'netProfit': !exists(json, 'netProfit') ? undefined : json['netProfit'],
    'shippingCost': !exists(json, 'shippingCost') ? undefined : json['shippingCost'],
    'shippingCharged': !exists(json, 'shippingCharged') ? undefined : json['shippingCharged'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'costOfGoods': !exists(json, 'costOfGoods') ? undefined : json['costOfGoods'],
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : (json['cancelledAt'] === null ? null : new Date(json['cancelledAt'])),
    'deletedAt': !exists(json, 'deletedAt') ? undefined : (json['deletedAt'] === null ? null : new Date(json['deletedAt'])),
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'platformFee': !exists(json, 'platformFee') ? undefined : json['platformFee'],
    'taxCollected': !exists(json, 'taxCollected') ? undefined : json['taxCollected'],
    'feeSource': !exists(json, 'feeSource') ? undefined : json['feeSource'],
    'detectedBy': json['detectedBy'],
    'detectedAt': (new Date(json['detectedAt'])),
    'documents': !exists(json, 'documents') ? undefined : (json['documents'] === null ? null : (json['documents'] as Array<any>).map(ListSalesItemDocumentsFromJSON)),
    'refundedAmount': !exists(json, 'refundedAmount') ? undefined : json['refundedAmount'],
    'detailsPending': json['detailsPending'],
    'variantSku': !exists(json, 'variantSku') ? undefined : json['variantSku'],
  };
}

export function ListSalesItemToJSON(value?: ListSalesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appShare': GetOrderResponseAppShareToJSON(value.appShare),
    'id': value.id,
    'userId': value.userId,
    'platform': value.platform,
    'currency': value.currency,
    'storefrontId': value.storefrontId,
    'variantId': value.variantId,
    'netProfit': value.netProfit,
    'shippingCost': value.shippingCost,
    'shippingCharged': value.shippingCharged,
    'inventoryItemId': value.inventoryItemId,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'platformOrderId': value.platformOrderId,
    'costOfGoods': value.costOfGoods,
    'cancelledAt': value.cancelledAt === undefined ? undefined : (value.cancelledAt === null ? null : value.cancelledAt.toISOString()),
    'deletedAt': value.deletedAt === undefined ? undefined : (value.deletedAt === null ? null : value.deletedAt.toISOString()),
    'orderId': value.orderId,
    'salePrice': value.salePrice,
    'platformFee': value.platformFee,
    'taxCollected': value.taxCollected,
    'feeSource': value.feeSource,
    'detectedBy': value.detectedBy,
    'detectedAt': (value.detectedAt.toISOString()),
    'documents': value.documents === undefined ? undefined : (value.documents === null ? null : (value.documents as Array<any>).map(ListSalesItemDocumentsToJSON)),
    'refundedAmount': value.refundedAmount,
    'detailsPending': value.detailsPending,
    'variantSku': value.variantSku,
  };
}

