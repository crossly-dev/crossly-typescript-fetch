import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPlaceCollectionResponseDataPieces {
  owned: boolean;
  /**
   * 1-based, in the set's order: "#7" on an empty plinth.
   */
  number: number;
  position: Array<number>;
  rotationY: number;
  /**
   * The object it is drawn as on its plinth (the set's category room's shape
   * rules, model-choice.ts: a coin is a coin, a figure a figure), or absent
   * for a category with no model, which stays the framed photograph.
   */
  model?: string | null;
  skuId: string;
  title: string;
  imageUrl?: string | null;
  /**
   * The owner's inventory item for this piece, when they have it.
   */
  itemId?: string | null;
}

export function GetWorldPlaceCollectionResponseDataPiecesFromJSON(json: any): GetWorldPlaceCollectionResponseDataPieces {
  return GetWorldPlaceCollectionResponseDataPiecesFromJSONTyped(json, false);
}

export function GetWorldPlaceCollectionResponseDataPiecesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceCollectionResponseDataPieces {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'owned': json['owned'],
    'number': json['number'],
    'position': json['position'],
    'rotationY': json['rotationY'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'skuId': json['skuId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
  };
}

export function GetWorldPlaceCollectionResponseDataPiecesToJSON(value?: GetWorldPlaceCollectionResponseDataPieces | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'owned': value.owned,
    'number': value.number,
    'position': value.position,
    'rotationY': value.rotationY,
    'model': value.model,
    'skuId': value.skuId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'itemId': value.itemId,
  };
}

