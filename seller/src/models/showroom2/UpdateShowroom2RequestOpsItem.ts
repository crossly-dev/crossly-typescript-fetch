import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroom2RequestOpsItem {
  fixtureId?: string;
  unit?: number;
  slot?: number;
  itemId?: string;
  op: string;
  replace?: boolean;
  unitId?: string | null;
  filter?: { [key: string]: any; };
  sort?: { [key: string]: any; };
  mode?: UpdateShowroom2RequestOpsItemModeEnum;
  by?: UpdateShowroom2RequestOpsItemByEnum;
  dir?: UpdateShowroom2RequestOpsItemDirEnum;
  fixture?: { [key: string]: any; };
  patch?: { [key: string]: any; };
  room?: { [key: string]: any; };
  settings?: { [key: string]: any; };
}

export enum UpdateShowroom2RequestOpsItemModeEnum {
  Replace = 'replace',
  Append = 'append'
}/**
*/
export enum UpdateShowroom2RequestOpsItemByEnum {
  age = 'age',
  title = 'title',
  price = 'price',
  valueOption = 'value'
}/**
*/
export enum UpdateShowroom2RequestOpsItemDirEnum {
  Asc = 'asc',
  Desc = 'desc'
}

export function UpdateShowroom2RequestOpsItemFromJSON(json: any): UpdateShowroom2RequestOpsItem {
  return UpdateShowroom2RequestOpsItemFromJSONTyped(json, false);
}

export function UpdateShowroom2RequestOpsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2RequestOpsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fixtureId': !exists(json, 'fixtureId') ? undefined : json['fixtureId'],
    'unit': !exists(json, 'unit') ? undefined : json['unit'],
    'slot': !exists(json, 'slot') ? undefined : json['slot'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
    'op': json['op'],
    'replace': !exists(json, 'replace') ? undefined : json['replace'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
    'filter': !exists(json, 'filter') ? undefined : json['filter'],
    'sort': !exists(json, 'sort') ? undefined : json['sort'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'by': !exists(json, 'by') ? undefined : json['by'],
    'dir': !exists(json, 'dir') ? undefined : json['dir'],
    'fixture': !exists(json, 'fixture') ? undefined : json['fixture'],
    'patch': !exists(json, 'patch') ? undefined : json['patch'],
    'room': !exists(json, 'room') ? undefined : json['room'],
    'settings': !exists(json, 'settings') ? undefined : json['settings'],
  };
}

export function UpdateShowroom2RequestOpsItemToJSON(value?: UpdateShowroom2RequestOpsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fixtureId': value.fixtureId,
    'unit': value.unit,
    'slot': value.slot,
    'itemId': value.itemId,
    'op': value.op,
    'replace': value.replace,
    'unitId': value.unitId,
    'filter': value.filter,
    'sort': value.sort,
    'mode': value.mode,
    'by': value.by,
    'dir': value.dir,
    'fixture': value.fixture,
    'patch': value.patch,
    'room': value.room,
    'settings': value.settings,
  };
}

