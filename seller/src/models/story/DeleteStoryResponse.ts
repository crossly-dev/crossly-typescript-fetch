import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteSkuPresetResponse,
  DeleteSkuPresetResponseFromJSON,
  DeleteSkuPresetResponseFromJSONTyped,
  DeleteSkuPresetResponseToJSON,
} from '../sku/DeleteSkuPresetResponse.ts';

export interface DeleteStoryResponse {
  data: DeleteSkuPresetResponse;
}

export function DeleteStoryResponseFromJSON(json: any): DeleteStoryResponse {
  return DeleteStoryResponseFromJSONTyped(json, false);
}

export function DeleteStoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteStoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteSkuPresetResponseFromJSON(json['data']),
  };
}

export function DeleteStoryResponseToJSON(value?: DeleteStoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteSkuPresetResponseToJSON(value.data),
  };
}

