import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneShopPlaceResponseData {
  sceneId: string;
  inventoryItemId: string;
  inventoryUnitId?: string | null;
  slotIndex: number;
  containerIndex: number;
  /**
   * False = placed by the automatic layout, not by a person.
   */
  pinned: boolean;
  listingId?: string | null;
  fixtureId: string;
  unit: number;
  slot: number;
  itemId: string;
  unitId?: string | null;
}

export function CreateSpatialSceneShopPlaceResponseDataFromJSON(json: any): CreateSpatialSceneShopPlaceResponseData {
  return CreateSpatialSceneShopPlaceResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialSceneShopPlaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneShopPlaceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'inventoryItemId': json['inventoryItemId'],
    'inventoryUnitId': !exists(json, 'inventoryUnitId') ? undefined : json['inventoryUnitId'],
    'slotIndex': json['slotIndex'],
    'containerIndex': json['containerIndex'],
    'pinned': json['pinned'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'fixtureId': json['fixtureId'],
    'unit': json['unit'],
    'slot': json['slot'],
    'itemId': json['itemId'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
  };
}

export function CreateSpatialSceneShopPlaceResponseDataToJSON(value?: CreateSpatialSceneShopPlaceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'inventoryItemId': value.inventoryItemId,
    'inventoryUnitId': value.inventoryUnitId,
    'slotIndex': value.slotIndex,
    'containerIndex': value.containerIndex,
    'pinned': value.pinned,
    'listingId': value.listingId,
    'fixtureId': value.fixtureId,
    'unit': value.unit,
    'slot': value.slot,
    'itemId': value.itemId,
    'unitId': value.unitId,
  };
}

