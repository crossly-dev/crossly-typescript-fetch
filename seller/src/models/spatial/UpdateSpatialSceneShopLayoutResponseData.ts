import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialSceneShopLayoutResponseDataSections,
  UpdateSpatialSceneShopLayoutResponseDataSectionsFromJSON,
  UpdateSpatialSceneShopLayoutResponseDataSectionsFromJSONTyped,
  UpdateSpatialSceneShopLayoutResponseDataSectionsToJSON,
} from './UpdateSpatialSceneShopLayoutResponseDataSections.ts';
import {
  UpdateSpatialSceneShopLayoutResponseDataShell,
  UpdateSpatialSceneShopLayoutResponseDataShellFromJSON,
  UpdateSpatialSceneShopLayoutResponseDataShellFromJSONTyped,
  UpdateSpatialSceneShopLayoutResponseDataShellToJSON,
} from './UpdateSpatialSceneShopLayoutResponseDataShell.ts';

export interface UpdateSpatialSceneShopLayoutResponseData {
  v: number;
  shell: UpdateSpatialSceneShopLayoutResponseDataShell;
  sections: Array<UpdateSpatialSceneShopLayoutResponseDataSections>;
}

export function UpdateSpatialSceneShopLayoutResponseDataFromJSON(json: any): UpdateSpatialSceneShopLayoutResponseData {
  return UpdateSpatialSceneShopLayoutResponseDataFromJSONTyped(json, false);
}

export function UpdateSpatialSceneShopLayoutResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneShopLayoutResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'v': json['v'],
    'shell': UpdateSpatialSceneShopLayoutResponseDataShellFromJSON(json['shell']),
    'sections': ((json['sections'] as Array<any>).map(UpdateSpatialSceneShopLayoutResponseDataSectionsFromJSON)),
  };
}

export function UpdateSpatialSceneShopLayoutResponseDataToJSON(value?: UpdateSpatialSceneShopLayoutResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'v': value.v,
    'shell': UpdateSpatialSceneShopLayoutResponseDataShellToJSON(value.shell),
    'sections': ((value.sections as Array<any>).map(UpdateSpatialSceneShopLayoutResponseDataSectionsToJSON)),
  };
}

