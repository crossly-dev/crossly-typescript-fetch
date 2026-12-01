import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSavedViewRequestLayoutMobileMetaItem,
  CreateSavedViewRequestLayoutMobileMetaItemFromJSON,
  CreateSavedViewRequestLayoutMobileMetaItemFromJSONTyped,
  CreateSavedViewRequestLayoutMobileMetaItemToJSON,
} from './CreateSavedViewRequestLayoutMobileMetaItem.ts';

export interface CreateSavedViewRequestLayout {
  columns: Array<string>;
  photo: boolean;
  density: CreateSavedViewRequestLayoutDensityEnum;
  mobileMeta?: Array<CreateSavedViewRequestLayoutMobileMetaItem>;
}

export enum CreateSavedViewRequestLayoutDensityEnum {
  Compact = 'compact',
  Comfortable = 'comfortable'
}

export function CreateSavedViewRequestLayoutFromJSON(json: any): CreateSavedViewRequestLayout {
  return CreateSavedViewRequestLayoutFromJSONTyped(json, false);
}

export function CreateSavedViewRequestLayoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSavedViewRequestLayout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'columns': json['columns'],
    'photo': json['photo'],
    'density': json['density'],
    'mobileMeta': !exists(json, 'mobileMeta') ? undefined : ((json['mobileMeta'] as Array<any>).map(CreateSavedViewRequestLayoutMobileMetaItemFromJSON)),
  };
}

export function CreateSavedViewRequestLayoutToJSON(value?: CreateSavedViewRequestLayout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'columns': value.columns,
    'photo': value.photo,
    'density': value.density,
    'mobileMeta': value.mobileMeta === undefined ? undefined : ((value.mobileMeta as Array<any>).map(CreateSavedViewRequestLayoutMobileMetaItemToJSON)),
  };
}

