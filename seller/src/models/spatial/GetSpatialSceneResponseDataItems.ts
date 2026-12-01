import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneResponseDataItemsSize,
  GetSpatialSceneResponseDataItemsSizeFromJSON,
  GetSpatialSceneResponseDataItemsSizeFromJSONTyped,
  GetSpatialSceneResponseDataItemsSizeToJSON,
} from './GetSpatialSceneResponseDataItemsSize.ts';

export interface GetSpatialSceneResponseDataItems {
  id: string;
  unitId?: string | null;
  model?: string | null;
  title: string;
  imageUrl?: string | null;
  /**
   * A small copy of `imageUrl`, when the catalog has one.
   * 
   * The room binds this for everything except the few items you are standing
   * in front of. A 600x600 original costs 1.83 MiB of VRAM; a 150x150 thumb
   * costs 0.11 MiB, and at more than a couple of metres they are the same
   * handful of pixels on screen. Null when the catalog never made one, which
   * the renderer treats as "use the original" rather than as "draw nothing".
   */
  thumbUrl?: string | null;
  size?: GetSpatialSceneResponseDataItemsSize | null;
  /**
   * Cents the seller paid. Drives the `value` overlay and capital density.
   */
  costCents?: number | null;
  /**
   * Days since first listed anywhere. Drives the `aging` overlay.
   */
  ageDays?: number | null;
  status: string;
  /**
   * Free-text or structured location, when the unit has one.
   */
  location?: string | null;
  /**
   * True when this row resolved to a catalog product.
   */
  marketTagged: boolean;
  /**
   * Catalogue variant, when resolved. The key captured models hang off.
   */
  variantId?: string | null;
  /**
   * A real mesh captured for this catalogue product, when one exists.
   * 
   * The renderer prefers it over the category's parametric mesh. Kept OFF
   * `ItemModel` on purpose: that is a closed set validated by `isItemModel()`
   * because the key becomes a `/models/<key>.glb` path, and a per-item URL can
   * never be a member of a finite vocabulary.
   */
  capturedModelUrl?: string | null;
  /**
   * The item's real surface, for the category mesh. Cheaper than geometry.
   */
  capturedTextureUrl?: string | null;
  /**
   * Longest real edge in millimetres, when a capture MEASURED the item.
   * 
   * Undefined or null is the ordinary case: the renderer fits the mesh to the
   * slot the room allocated. A number means it can be drawn at its true size
   * instead, which for furniture is the difference between a sofa that fits
   * through the door and one that only looks like it does.
   */
  capturedLongestMm?: number | null;
}

export function GetSpatialSceneResponseDataItemsFromJSON(json: any): GetSpatialSceneResponseDataItems {
  return GetSpatialSceneResponseDataItemsFromJSONTyped(json, false);
}

export function GetSpatialSceneResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'size': !exists(json, 'size') ? undefined : GetSpatialSceneResponseDataItemsSizeFromJSON(json['size']),
    'costCents': !exists(json, 'costCents') ? undefined : json['costCents'],
    'ageDays': !exists(json, 'ageDays') ? undefined : json['ageDays'],
    'status': json['status'],
    'location': !exists(json, 'location') ? undefined : json['location'],
    'marketTagged': json['marketTagged'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'capturedModelUrl': !exists(json, 'capturedModelUrl') ? undefined : json['capturedModelUrl'],
    'capturedTextureUrl': !exists(json, 'capturedTextureUrl') ? undefined : json['capturedTextureUrl'],
    'capturedLongestMm': !exists(json, 'capturedLongestMm') ? undefined : json['capturedLongestMm'],
  };
}

export function GetSpatialSceneResponseDataItemsToJSON(value?: GetSpatialSceneResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'unitId': value.unitId,
    'model': value.model,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'thumbUrl': value.thumbUrl,
    'size': GetSpatialSceneResponseDataItemsSizeToJSON(value.size),
    'costCents': value.costCents,
    'ageDays': value.ageDays,
    'status': value.status,
    'location': value.location,
    'marketTagged': value.marketTagged,
    'variantId': value.variantId,
    'capturedModelUrl': value.capturedModelUrl,
    'capturedTextureUrl': value.capturedTextureUrl,
    'capturedLongestMm': value.capturedLongestMm,
  };
}

