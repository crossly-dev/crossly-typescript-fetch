import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateProductFeedItemResponseOverride,
  UpdateProductFeedItemResponseOverrideFromJSON,
  UpdateProductFeedItemResponseOverrideFromJSONTyped,
  UpdateProductFeedItemResponseOverrideToJSON,
} from './UpdateProductFeedItemResponseOverride.ts';

export interface UpdateProductFeedItemResponse {
  override?: UpdateProductFeedItemResponseOverride | null;
}

export function UpdateProductFeedItemResponseFromJSON(json: any): UpdateProductFeedItemResponse {
  return UpdateProductFeedItemResponseFromJSONTyped(json, false);
}

export function UpdateProductFeedItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductFeedItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'override': !exists(json, 'override') ? undefined : UpdateProductFeedItemResponseOverrideFromJSON(json['override']),
  };
}

export function UpdateProductFeedItemResponseToJSON(value?: UpdateProductFeedItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'override': UpdateProductFeedItemResponseOverrideToJSON(value.override),
  };
}

