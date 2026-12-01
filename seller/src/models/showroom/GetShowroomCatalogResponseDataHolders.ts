import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomCatalogResponseDataHoldersFitsItem,
  GetShowroomCatalogResponseDataHoldersFitsItemFromJSON,
  GetShowroomCatalogResponseDataHoldersFitsItemFromJSONTyped,
  GetShowroomCatalogResponseDataHoldersFitsItemToJSON,
} from './GetShowroomCatalogResponseDataHoldersFitsItem.ts';

export interface GetShowroomCatalogResponseDataHolders {
  owned: boolean;
  /**
   * The model key, also the cosmetics SKU's unlock value: a `('prop', key)` entitlement.
   */
  key: string;
  label: string;
  kind: GetShowroomCatalogResponseDataHoldersKindEnum;
  /**
   * The fixture types (fixtureTypeOf) this holder can carry.
   */
  fits: Array<GetShowroomCatalogResponseDataHoldersFitsItem>;
  /**
   * Free holders need nothing owned; the rest are bought in the in-world cosmetics market.
   */
  free: boolean;
}

export enum GetShowroomCatalogResponseDataHoldersKindEnum {
  Table = 'table',
  Bin = 'bin',
  Case = 'case',
  Shelf = 'shelf',
  Wall = 'wall',
  Plinth = 'plinth',
  Rack = 'rack',
  Mannequin = 'mannequin'
}

export function GetShowroomCatalogResponseDataHoldersFromJSON(json: any): GetShowroomCatalogResponseDataHolders {
  return GetShowroomCatalogResponseDataHoldersFromJSONTyped(json, false);
}

export function GetShowroomCatalogResponseDataHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponseDataHolders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'owned': json['owned'],
    'key': json['key'],
    'label': json['label'],
    'kind': json['kind'],
    'fits': ((json['fits'] as Array<any>).map(GetShowroomCatalogResponseDataHoldersFitsItemFromJSON)),
    'free': json['free'],
  };
}

export function GetShowroomCatalogResponseDataHoldersToJSON(value?: GetShowroomCatalogResponseDataHolders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'owned': value.owned,
    'key': value.key,
    'label': value.label,
    'kind': value.kind,
    'fits': ((value.fits as Array<any>).map(GetShowroomCatalogResponseDataHoldersFitsItemToJSON)),
    'free': value.free,
  };
}

