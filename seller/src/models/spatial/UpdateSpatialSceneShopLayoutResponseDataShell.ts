import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialSceneShopLayoutResponseDataShell {
  size: UpdateSpatialSceneShopLayoutResponseDataShellSizeEnum;
  ceiling: number;
}

export enum UpdateSpatialSceneShopLayoutResponseDataShellSizeEnum {
  Auto = 'auto',
  Compact = 'compact',
  Standard = 'standard',
  Large = 'large',
  Flagship = 'flagship'
}

export function UpdateSpatialSceneShopLayoutResponseDataShellFromJSON(json: any): UpdateSpatialSceneShopLayoutResponseDataShell {
  return UpdateSpatialSceneShopLayoutResponseDataShellFromJSONTyped(json, false);
}

export function UpdateSpatialSceneShopLayoutResponseDataShellFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneShopLayoutResponseDataShell {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'size': json['size'],
    'ceiling': json['ceiling'],
  };
}

export function UpdateSpatialSceneShopLayoutResponseDataShellToJSON(value?: UpdateSpatialSceneShopLayoutResponseDataShell | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'size': value.size,
    'ceiling': value.ceiling,
  };
}

