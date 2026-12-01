import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldOutfitResponseDataPresetAppearance,
  CreateWorldOutfitResponseDataPresetAppearanceFromJSON,
  CreateWorldOutfitResponseDataPresetAppearanceFromJSONTyped,
  CreateWorldOutfitResponseDataPresetAppearanceToJSON,
} from './CreateWorldOutfitResponseDataPresetAppearance.ts';

export interface CreateWorldOutfitResponseDataPreset {
  id: string;
  name: string;
  appearance: CreateWorldOutfitResponseDataPresetAppearance;
  items: Array<{ [key: string]: any; }>;
  createdAt: string;
  updatedAt: string;
}

export function CreateWorldOutfitResponseDataPresetFromJSON(json: any): CreateWorldOutfitResponseDataPreset {
  return CreateWorldOutfitResponseDataPresetFromJSONTyped(json, false);
}

export function CreateWorldOutfitResponseDataPresetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitResponseDataPreset {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'appearance': CreateWorldOutfitResponseDataPresetAppearanceFromJSON(json['appearance']),
    'items': json['items'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function CreateWorldOutfitResponseDataPresetToJSON(value?: CreateWorldOutfitResponseDataPreset | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'appearance': CreateWorldOutfitResponseDataPresetAppearanceToJSON(value.appearance),
    'items': value.items,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

