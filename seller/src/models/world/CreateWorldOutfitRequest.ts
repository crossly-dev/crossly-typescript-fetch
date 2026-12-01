import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldOutfitRequest {
  name: string;
  appearance?: { [key: string]: any; };
}

export function CreateWorldOutfitRequestFromJSON(json: any): CreateWorldOutfitRequest {
  return CreateWorldOutfitRequestFromJSONTyped(json, false);
}

export function CreateWorldOutfitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'appearance': !exists(json, 'appearance') ? undefined : json['appearance'],
  };
}

export function CreateWorldOutfitRequestToJSON(value?: CreateWorldOutfitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'appearance': value.appearance,
  };
}

