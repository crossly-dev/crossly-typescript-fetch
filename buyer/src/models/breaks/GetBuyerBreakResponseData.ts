import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerBreakResponseDataDraw,
  GetBuyerBreakResponseDataDrawFromJSON,
  GetBuyerBreakResponseDataDrawFromJSONTyped,
  GetBuyerBreakResponseDataDrawToJSON,
} from './GetBuyerBreakResponseDataDraw.ts';
import {
  GetBuyerBreakResponseDataSeller,
  GetBuyerBreakResponseDataSellerFromJSON,
  GetBuyerBreakResponseDataSellerFromJSONTyped,
  GetBuyerBreakResponseDataSellerToJSON,
} from './GetBuyerBreakResponseDataSeller.ts';
import {
  GetBuyerBreakResponseDataSpots,
  GetBuyerBreakResponseDataSpotsFromJSON,
  GetBuyerBreakResponseDataSpotsFromJSONTyped,
  GetBuyerBreakResponseDataSpotsToJSON,
} from './GetBuyerBreakResponseDataSpots.ts';

export interface GetBuyerBreakResponseData {
  id: string;
  title: string;
  product?: string | null;
  format: string;
  status: string;
  slug?: string | null;
  priceCents: number;
  streamId?: string | null;
  seller: GetBuyerBreakResponseDataSeller;
  spots: Array<GetBuyerBreakResponseDataSpots>;
  spotsLeft: number;
  seedCommit: string;
  seed?: string | null;
  draw?: Array<GetBuyerBreakResponseDataDraw> | null;
  createdAt: string;
  assignedAt?: string | null;
}

export function GetBuyerBreakResponseDataFromJSON(json: any): GetBuyerBreakResponseData {
  return GetBuyerBreakResponseDataFromJSONTyped(json, false);
}

export function GetBuyerBreakResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBreakResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'product': !exists(json, 'product') ? undefined : json['product'],
    'format': json['format'],
    'status': json['status'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'priceCents': json['priceCents'],
    'streamId': !exists(json, 'streamId') ? undefined : json['streamId'],
    'seller': GetBuyerBreakResponseDataSellerFromJSON(json['seller']),
    'spots': ((json['spots'] as Array<any>).map(GetBuyerBreakResponseDataSpotsFromJSON)),
    'spotsLeft': json['spotsLeft'],
    'seedCommit': json['seedCommit'],
    'seed': !exists(json, 'seed') ? undefined : json['seed'],
    'draw': !exists(json, 'draw') ? undefined : (json['draw'] === null ? null : (json['draw'] as Array<any>).map(GetBuyerBreakResponseDataDrawFromJSON)),
    'createdAt': json['createdAt'],
    'assignedAt': !exists(json, 'assignedAt') ? undefined : json['assignedAt'],
  };
}

export function GetBuyerBreakResponseDataToJSON(value?: GetBuyerBreakResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'product': value.product,
    'format': value.format,
    'status': value.status,
    'slug': value.slug,
    'priceCents': value.priceCents,
    'streamId': value.streamId,
    'seller': GetBuyerBreakResponseDataSellerToJSON(value.seller),
    'spots': ((value.spots as Array<any>).map(GetBuyerBreakResponseDataSpotsToJSON)),
    'spotsLeft': value.spotsLeft,
    'seedCommit': value.seedCommit,
    'seed': value.seed,
    'draw': value.draw === undefined ? undefined : (value.draw === null ? null : (value.draw as Array<any>).map(GetBuyerBreakResponseDataDrawToJSON)),
    'createdAt': value.createdAt,
    'assignedAt': value.assignedAt,
  };
}

