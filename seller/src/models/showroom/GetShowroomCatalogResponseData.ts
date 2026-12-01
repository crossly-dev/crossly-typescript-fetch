import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomCatalogResponseDataFixtures,
  GetShowroomCatalogResponseDataFixturesFromJSON,
  GetShowroomCatalogResponseDataFixturesFromJSONTyped,
  GetShowroomCatalogResponseDataFixturesToJSON,
} from './GetShowroomCatalogResponseDataFixtures.ts';
import {
  GetShowroomCatalogResponseDataHolders,
  GetShowroomCatalogResponseDataHoldersFromJSON,
  GetShowroomCatalogResponseDataHoldersFromJSONTyped,
  GetShowroomCatalogResponseDataHoldersToJSON,
} from './GetShowroomCatalogResponseDataHolders.ts';
import {
  GetShowroomCatalogResponseDataSizes,
  GetShowroomCatalogResponseDataSizesFromJSON,
  GetShowroomCatalogResponseDataSizesFromJSONTyped,
  GetShowroomCatalogResponseDataSizesToJSON,
} from './GetShowroomCatalogResponseDataSizes.ts';

export interface GetShowroomCatalogResponseData {
  fixtures: Array<GetShowroomCatalogResponseDataFixtures>;
  sizes: Array<GetShowroomCatalogResponseDataSizes>;
  themes: Array<string>;
  surfaces: Array<string>;
  shopfronts: Array<string>;
  facades: Array<string>;
  signStyles: Array<string>;
  signFonts: Array<string>;
  windowMoods: Array<string>;
  /**
   * Every holder with whether this seller may use it (free, or a premium one they bought in the in-world cosmetics
   * market). The signed-in catalog routes fill in what this seller owns; the bare catalog marks only the free ones
   * owned (a builder's holder picker).
   */
  holders: Array<GetShowroomCatalogResponseDataHolders>;
}

export function GetShowroomCatalogResponseDataFromJSON(json: any): GetShowroomCatalogResponseData {
  return GetShowroomCatalogResponseDataFromJSONTyped(json, false);
}

export function GetShowroomCatalogResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fixtures': ((json['fixtures'] as Array<any>).map(GetShowroomCatalogResponseDataFixturesFromJSON)),
    'sizes': ((json['sizes'] as Array<any>).map(GetShowroomCatalogResponseDataSizesFromJSON)),
    'themes': json['themes'],
    'surfaces': json['surfaces'],
    'shopfronts': json['shopfronts'],
    'facades': json['facades'],
    'signStyles': json['signStyles'],
    'signFonts': json['signFonts'],
    'windowMoods': json['windowMoods'],
    'holders': ((json['holders'] as Array<any>).map(GetShowroomCatalogResponseDataHoldersFromJSON)),
  };
}

export function GetShowroomCatalogResponseDataToJSON(value?: GetShowroomCatalogResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fixtures': ((value.fixtures as Array<any>).map(GetShowroomCatalogResponseDataFixturesToJSON)),
    'sizes': ((value.sizes as Array<any>).map(GetShowroomCatalogResponseDataSizesToJSON)),
    'themes': value.themes,
    'surfaces': value.surfaces,
    'shopfronts': value.shopfronts,
    'facades': value.facades,
    'signStyles': value.signStyles,
    'signFonts': value.signFonts,
    'windowMoods': value.windowMoods,
    'holders': ((value.holders as Array<any>).map(GetShowroomCatalogResponseDataHoldersToJSON)),
  };
}

