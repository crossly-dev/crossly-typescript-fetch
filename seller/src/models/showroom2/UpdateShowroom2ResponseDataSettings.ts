import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroom2ResponseDataSettingsGroupByItem,
  UpdateShowroom2ResponseDataSettingsGroupByItemFromJSON,
  UpdateShowroom2ResponseDataSettingsGroupByItemFromJSONTyped,
  UpdateShowroom2ResponseDataSettingsGroupByItemToJSON,
} from './UpdateShowroom2ResponseDataSettingsGroupByItem.ts';
import {
  UpdateShowroom2ResponseDataSettingsHours,
  UpdateShowroom2ResponseDataSettingsHoursFromJSON,
  UpdateShowroom2ResponseDataSettingsHoursFromJSONTyped,
  UpdateShowroom2ResponseDataSettingsHoursToJSON,
} from './UpdateShowroom2ResponseDataSettingsHours.ts';
import {
  UpdateShowroom2ResponseDataSettingsSortByItem,
  UpdateShowroom2ResponseDataSettingsSortByItemFromJSON,
  UpdateShowroom2ResponseDataSettingsSortByItemFromJSONTyped,
  UpdateShowroom2ResponseDataSettingsSortByItemToJSON,
} from './UpdateShowroom2ResponseDataSettingsSortByItem.ts';

export interface UpdateShowroom2ResponseDataSettings {
  visibility: UpdateShowroom2ResponseDataSettingsVisibilityEnum;
  /**
   * False = holders only (an NFT holder gate set on the room). Setting false needs a gate configured first.
   */
  openToAll: boolean;
  groupBy: Array<UpdateShowroom2ResponseDataSettingsGroupByItem>;
  sortBy: Array<UpdateShowroom2ResponseDataSettingsSortByItem>;
  /**
   * The owner's default overlay in the 3D room (aging stock, capital held, listing status).
   */
  overlay: UpdateShowroom2ResponseDataSettingsOverlayEnum;
  /**
   * Opt-in: stand every live item of the store on its fixtures automatically. Off (the default for a new showroom)
   * = the showroom shows exactly what is pinned. Omitted on a write = unchanged.
   */
  autoIncludeInventory?: boolean | null;
  hours?: UpdateShowroom2ResponseDataSettingsHours | null;
}

export enum UpdateShowroom2ResponseDataSettingsVisibilityEnum {
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public'
}/**
*/
export enum UpdateShowroom2ResponseDataSettingsOverlayEnum {
  status = 'status',
  none = 'none',
  valueOption = 'value',
  aging = 'aging'
}

export function UpdateShowroom2ResponseDataSettingsFromJSON(json: any): UpdateShowroom2ResponseDataSettings {
  return UpdateShowroom2ResponseDataSettingsFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visibility': json['visibility'],
    'openToAll': json['openToAll'],
    'groupBy': ((json['groupBy'] as Array<any>).map(UpdateShowroom2ResponseDataSettingsGroupByItemFromJSON)),
    'sortBy': ((json['sortBy'] as Array<any>).map(UpdateShowroom2ResponseDataSettingsSortByItemFromJSON)),
    'overlay': json['overlay'],
    'autoIncludeInventory': !exists(json, 'autoIncludeInventory') ? undefined : json['autoIncludeInventory'],
    'hours': !exists(json, 'hours') ? undefined : UpdateShowroom2ResponseDataSettingsHoursFromJSON(json['hours']),
  };
}

export function UpdateShowroom2ResponseDataSettingsToJSON(value?: UpdateShowroom2ResponseDataSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visibility': value.visibility,
    'openToAll': value.openToAll,
    'groupBy': ((value.groupBy as Array<any>).map(UpdateShowroom2ResponseDataSettingsGroupByItemToJSON)),
    'sortBy': ((value.sortBy as Array<any>).map(UpdateShowroom2ResponseDataSettingsSortByItemToJSON)),
    'overlay': value.overlay,
    'autoIncludeInventory': value.autoIncludeInventory,
    'hours': UpdateShowroom2ResponseDataSettingsHoursToJSON(value.hours),
  };
}

