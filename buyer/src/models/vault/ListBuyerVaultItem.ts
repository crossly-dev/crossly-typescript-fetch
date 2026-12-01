import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultItem {
  id: string;
  status: string;
  skuId: string;
  skuName?: string | null;
  imageUrl?: string | null;
  variantId?: string | null;
  variantLabel?: string | null;
  condition: string;
  gradeKey?: string | null;
  location?: string | null;
  lastSaleCents?: number | null;
  askPriceCents?: number | null;
  withdrawSpeed?: string | null;
  withdrawTracking?: string | null;
  receivedAt?: string | null;
  /**
   * What is really going on with it: in_auction, pledged, collateral, lent, in_grading, gift_pending, else the status.
   */
  situation?: string | null;
  earlyWithdrawFeeCents?: number | null;
}

export function ListBuyerVaultItemFromJSON(json: any): ListBuyerVaultItem {
  return ListBuyerVaultItemFromJSONTyped(json, false);
}

export function ListBuyerVaultItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'skuId': json['skuId'],
    'skuName': !exists(json, 'skuName') ? undefined : json['skuName'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'location': !exists(json, 'location') ? undefined : json['location'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'askPriceCents': !exists(json, 'askPriceCents') ? undefined : json['askPriceCents'],
    'withdrawSpeed': !exists(json, 'withdrawSpeed') ? undefined : json['withdrawSpeed'],
    'withdrawTracking': !exists(json, 'withdrawTracking') ? undefined : json['withdrawTracking'],
    'receivedAt': !exists(json, 'receivedAt') ? undefined : json['receivedAt'],
    'situation': !exists(json, 'situation') ? undefined : json['situation'],
    'earlyWithdrawFeeCents': !exists(json, 'earlyWithdrawFeeCents') ? undefined : json['earlyWithdrawFeeCents'],
  };
}

export function ListBuyerVaultItemToJSON(value?: ListBuyerVaultItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'skuId': value.skuId,
    'skuName': value.skuName,
    'imageUrl': value.imageUrl,
    'variantId': value.variantId,
    'variantLabel': value.variantLabel,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'location': value.location,
    'lastSaleCents': value.lastSaleCents,
    'askPriceCents': value.askPriceCents,
    'withdrawSpeed': value.withdrawSpeed,
    'withdrawTracking': value.withdrawTracking,
    'receivedAt': value.receivedAt,
    'situation': value.situation,
    'earlyWithdrawFeeCents': value.earlyWithdrawFeeCents,
  };
}

