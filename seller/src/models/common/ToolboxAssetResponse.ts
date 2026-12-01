import { exists, mapValues } from '../../runtime.ts';
import {
  ListToolboxMineItem,
  ListToolboxMineItemFromJSON,
  ListToolboxMineItemFromJSONTyped,
  ListToolboxMineItemToJSON,
} from '../toolbox/ListToolboxMineItem.ts';

export interface ToolboxAssetResponse {
  data: ListToolboxMineItem;
}

export function ToolboxAssetResponseFromJSON(json: any): ToolboxAssetResponse {
  return ToolboxAssetResponseFromJSONTyped(json, false);
}

export function ToolboxAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ToolboxAssetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListToolboxMineItemFromJSON(json['data']),
  };
}

export function ToolboxAssetResponseToJSON(value?: ToolboxAssetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListToolboxMineItemToJSON(value.data),
  };
}

