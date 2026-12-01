import { exists, mapValues } from '../../runtime.ts';
export interface ListScanModelsItem {
  variantId?: string | null;
  inventoryItemId?: string | null;
  modelUrl?: string | null;
  textureUrl?: string | null;
  fidelity: string;
  longestEdgeMm?: number | null;
}

export function ListScanModelsItemFromJSON(json: any): ListScanModelsItem {
  return ListScanModelsItemFromJSONTyped(json, false);
}

export function ListScanModelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListScanModelsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'modelUrl': !exists(json, 'modelUrl') ? undefined : json['modelUrl'],
    'textureUrl': !exists(json, 'textureUrl') ? undefined : json['textureUrl'],
    'fidelity': json['fidelity'],
    'longestEdgeMm': !exists(json, 'longestEdgeMm') ? undefined : json['longestEdgeMm'],
  };
}

export function ListScanModelsItemToJSON(value?: ListScanModelsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'variantId': value.variantId,
    'inventoryItemId': value.inventoryItemId,
    'modelUrl': value.modelUrl,
    'textureUrl': value.textureUrl,
    'fidelity': value.fidelity,
    'longestEdgeMm': value.longestEdgeMm,
  };
}

