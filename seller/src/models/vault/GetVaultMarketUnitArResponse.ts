import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitArResponse {
  /**
   * The unit's own scanned mesh (absolute URL), when it has one: drawn instead of `model`.
   */
  scanUrl?: string | null;
  /**
   * The unit's market (a book key), for "Open its market".
   */
  bookKey?: string | null;
  /**
   * Where the page's back link goes: the unit's story.
   */
  backPath: string;
  /**
   * The viewer holds this unit.
   */
  mine: boolean;
  title: string;
  /**
   * Path under /models, without `.glb` -- `item-sneaker`, `props/furn_sofa` -- or null: no mesh fits.
   */
  model?: string | null;
  imageUrl?: string | null;
  /**
   * Materials the listing's photo COLOUR lands on (furniture's tint targets).
   */
  tint: Array<string>;
  /**
   * Materials the listing's PHOTO lands on (a comic's cover, a card's face).
   */
  art: Array<string>;
  /**
   * model-viewer `scale` (x y z) for the photo card; null for real meshes, which are authored at size.
   */
  scale?: Array<number> | null;
}

export function GetVaultMarketUnitArResponseFromJSON(json: any): GetVaultMarketUnitArResponse {
  return GetVaultMarketUnitArResponseFromJSONTyped(json, false);
}

export function GetVaultMarketUnitArResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitArResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scanUrl': !exists(json, 'scanUrl') ? undefined : json['scanUrl'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'backPath': json['backPath'],
    'mine': json['mine'],
    'title': json['title'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'tint': json['tint'],
    'art': json['art'],
    'scale': !exists(json, 'scale') ? undefined : json['scale'],
  };
}

export function GetVaultMarketUnitArResponseToJSON(value?: GetVaultMarketUnitArResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scanUrl': value.scanUrl,
    'bookKey': value.bookKey,
    'backPath': value.backPath,
    'mine': value.mine,
    'title': value.title,
    'model': value.model,
    'imageUrl': value.imageUrl,
    'tint': value.tint,
    'art': value.art,
    'scale': value.scale,
  };
}

