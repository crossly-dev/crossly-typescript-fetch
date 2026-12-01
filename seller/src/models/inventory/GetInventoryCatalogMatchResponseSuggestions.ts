import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryCatalogMatchResponseSuggestions {
  [key: string]: object | any;
  id?: string;
  inventoryItemId?: string;
  status?: GetInventoryCatalogMatchResponseSuggestionsStatusEnum;
  source?: GetInventoryCatalogMatchResponseSuggestionsSourceEnum;
  score?: number;
  imageCosine?: number | null;
  titleScore?: number | null;
  reasons?: Array<string>;
  rank?: number;
  createdAt?: Date;
  item?: { [key: string]: object; };
  product?: { [key: string]: object; };
}

export enum GetInventoryCatalogMatchResponseSuggestionsStatusEnum {
  Pending = 'pending',
  Confirmed = 'confirmed',
  Dismissed = 'dismissed',
  Superseded = 'superseded'
}/**
*/
export enum GetInventoryCatalogMatchResponseSuggestionsSourceEnum {
  Identifier = 'identifier',
  Similarity = 'similarity'
}

export function GetInventoryCatalogMatchResponseSuggestionsFromJSON(json: any): GetInventoryCatalogMatchResponseSuggestions {
  return GetInventoryCatalogMatchResponseSuggestionsFromJSONTyped(json, false);
}

export function GetInventoryCatalogMatchResponseSuggestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryCatalogMatchResponseSuggestions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
      ...json,
    'id': !exists(json, 'id') ? undefined : json['id'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'score': !exists(json, 'score') ? undefined : json['score'],
    'imageCosine': !exists(json, 'imageCosine') ? undefined : json['imageCosine'],
    'titleScore': !exists(json, 'titleScore') ? undefined : json['titleScore'],
    'reasons': !exists(json, 'reasons') ? undefined : json['reasons'],
    'rank': !exists(json, 'rank') ? undefined : json['rank'],
    'createdAt': !exists(json, 'createdAt') ? undefined : (new Date(json['createdAt'])),
    'item': !exists(json, 'item') ? undefined : json['item'],
    'product': !exists(json, 'product') ? undefined : json['product'],
  };
}

export function GetInventoryCatalogMatchResponseSuggestionsToJSON(value?: GetInventoryCatalogMatchResponseSuggestions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
      ...value,
    'id': value.id,
    'inventoryItemId': value.inventoryItemId,
    'status': value.status,
    'source': value.source,
    'score': value.score,
    'imageCosine': value.imageCosine,
    'titleScore': value.titleScore,
    'reasons': value.reasons,
    'rank': value.rank,
    'createdAt': value.createdAt === undefined ? undefined : (value.createdAt.toISOString()),
    'item': value.item,
    'product': value.product,
  };
}

