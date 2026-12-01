import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryAdjustResponseDataCascade,
  CreateInventoryAdjustResponseDataCascadeFromJSON,
  CreateInventoryAdjustResponseDataCascadeFromJSONTyped,
  CreateInventoryAdjustResponseDataCascadeToJSON,
} from './CreateInventoryAdjustResponseDataCascade.ts';
import {
  UpdateInventoryKitResponseDataKit,
  UpdateInventoryKitResponseDataKitFromJSON,
  UpdateInventoryKitResponseDataKitFromJSONTyped,
  UpdateInventoryKitResponseDataKitToJSON,
} from './UpdateInventoryKitResponseDataKit.ts';

export interface UpdateInventoryKitResponseData {
  kit: UpdateInventoryKitResponseDataKit;
  cascade?: CreateInventoryAdjustResponseDataCascade | null;
}

export function UpdateInventoryKitResponseDataFromJSON(json: any): UpdateInventoryKitResponseData {
  return UpdateInventoryKitResponseDataFromJSONTyped(json, false);
}

export function UpdateInventoryKitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryKitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kit': UpdateInventoryKitResponseDataKitFromJSON(json['kit']),
    'cascade': !exists(json, 'cascade') ? undefined : CreateInventoryAdjustResponseDataCascadeFromJSON(json['cascade']),
  };
}

export function UpdateInventoryKitResponseDataToJSON(value?: UpdateInventoryKitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kit': UpdateInventoryKitResponseDataKitToJSON(value.kit),
    'cascade': CreateInventoryAdjustResponseDataCascadeToJSON(value.cascade),
  };
}

