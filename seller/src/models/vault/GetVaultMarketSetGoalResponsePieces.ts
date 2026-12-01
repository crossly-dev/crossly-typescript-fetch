import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSetGoalResponsePiecesBid,
  GetVaultMarketSetGoalResponsePiecesBidFromJSON,
  GetVaultMarketSetGoalResponsePiecesBidFromJSONTyped,
  GetVaultMarketSetGoalResponsePiecesBidToJSON,
} from './GetVaultMarketSetGoalResponsePiecesBid.ts';

export interface GetVaultMarketSetGoalResponsePieces {
  /**
   * 1-based, in the set's order (year, then natural number), as on the collection room's plinths.
   */
  number: number;
  held: boolean;
  /**
   * Units of this piece you hold that meet the target.
   */
  units: number;
  /**
   * At least one of them is on the shelf (stored or listed), not on its way.
   */
  onShelf: boolean;
  /**
   * The unit that counts (the first on the shelf, else the first on its way).
   */
  vaultItemId?: string | null;
  bid?: GetVaultMarketSetGoalResponsePiecesBid | null;
  skuId: string;
  title: string;
  imageUrl?: string | null;
}

export function GetVaultMarketSetGoalResponsePiecesFromJSON(json: any): GetVaultMarketSetGoalResponsePieces {
  return GetVaultMarketSetGoalResponsePiecesFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalResponsePiecesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalResponsePieces {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': json['number'],
    'held': json['held'],
    'units': json['units'],
    'onShelf': json['onShelf'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'bid': !exists(json, 'bid') ? undefined : GetVaultMarketSetGoalResponsePiecesBidFromJSON(json['bid']),
    'skuId': json['skuId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function GetVaultMarketSetGoalResponsePiecesToJSON(value?: GetVaultMarketSetGoalResponsePieces | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'held': value.held,
    'units': value.units,
    'onShelf': value.onShelf,
    'vaultItemId': value.vaultItemId,
    'bid': GetVaultMarketSetGoalResponsePiecesBidToJSON(value.bid),
    'skuId': value.skuId,
    'title': value.title,
    'imageUrl': value.imageUrl,
  };
}

