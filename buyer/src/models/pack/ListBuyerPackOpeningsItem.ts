import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerPackOpeningsItemProof,
  ListBuyerPackOpeningsItemProofFromJSON,
  ListBuyerPackOpeningsItemProofFromJSONTyped,
  ListBuyerPackOpeningsItemProofToJSON,
} from './ListBuyerPackOpeningsItemProof.ts';

export interface ListBuyerPackOpeningsItem {
  id: string;
  packTitle: string;
  packSlug: string;
  status: string;
  priceCents: number;
  valueCents?: number | null;
  buybackCents?: number | null;
  itemTitle?: string | null;
  imageUrl?: string | null;
  tierName?: string | null;
  vaultItemId?: string | null;
  openedAt?: string | null;
  proof: ListBuyerPackOpeningsItemProof;
}

export function ListBuyerPackOpeningsItemFromJSON(json: any): ListBuyerPackOpeningsItem {
  return ListBuyerPackOpeningsItemFromJSONTyped(json, false);
}

export function ListBuyerPackOpeningsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPackOpeningsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'packTitle': json['packTitle'],
    'packSlug': json['packSlug'],
    'status': json['status'],
    'priceCents': json['priceCents'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'buybackCents': !exists(json, 'buybackCents') ? undefined : json['buybackCents'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'tierName': !exists(json, 'tierName') ? undefined : json['tierName'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'openedAt': !exists(json, 'openedAt') ? undefined : json['openedAt'],
    'proof': ListBuyerPackOpeningsItemProofFromJSON(json['proof']),
  };
}

export function ListBuyerPackOpeningsItemToJSON(value?: ListBuyerPackOpeningsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'packTitle': value.packTitle,
    'packSlug': value.packSlug,
    'status': value.status,
    'priceCents': value.priceCents,
    'valueCents': value.valueCents,
    'buybackCents': value.buybackCents,
    'itemTitle': value.itemTitle,
    'imageUrl': value.imageUrl,
    'tierName': value.tierName,
    'vaultItemId': value.vaultItemId,
    'openedAt': value.openedAt,
    'proof': ListBuyerPackOpeningsItemProofToJSON(value.proof),
  };
}

