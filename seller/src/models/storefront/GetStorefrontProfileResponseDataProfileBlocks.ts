import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontProfileResponseDataProfileBlocks {
  kind: GetStorefrontProfileResponseDataProfileBlocksKindEnum;
  visible: boolean;
}

export enum GetStorefrontProfileResponseDataProfileBlocksKindEnum {
  Events = 'events',
  Shelves = 'shelves',
  About = 'about',
  Reviews = 'reviews',
  Policies = 'policies',
  Club = 'club',
  Lookbooks = 'lookbooks',
  Highlights = 'highlights',
  Clips = 'clips',
  Catalogs = 'catalogs'
}

export function GetStorefrontProfileResponseDataProfileBlocksFromJSON(json: any): GetStorefrontProfileResponseDataProfileBlocks {
  return GetStorefrontProfileResponseDataProfileBlocksFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseDataProfileBlocksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseDataProfileBlocks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'visible': json['visible'],
  };
}

export function GetStorefrontProfileResponseDataProfileBlocksToJSON(value?: GetStorefrontProfileResponseDataProfileBlocks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'visible': value.visible,
  };
}

