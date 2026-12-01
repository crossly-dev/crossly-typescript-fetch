import { exists, mapValues } from '../../runtime.ts';
export interface DeleteSkuPresetResponse {
  id: string;
  deleted: boolean;
}

export function DeleteSkuPresetResponseFromJSON(json: any): DeleteSkuPresetResponse {
  return DeleteSkuPresetResponseFromJSONTyped(json, false);
}

export function DeleteSkuPresetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSkuPresetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'deleted': json['deleted'],
  };
}

export function DeleteSkuPresetResponseToJSON(value?: DeleteSkuPresetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'deleted': value.deleted,
  };
}

