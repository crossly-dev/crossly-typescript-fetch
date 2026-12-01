import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroom2ResponseDataSettingsHours,
  UpdateShowroom2ResponseDataSettingsHoursFromJSON,
  UpdateShowroom2ResponseDataSettingsHoursFromJSONTyped,
  UpdateShowroom2ResponseDataSettingsHoursToJSON,
} from '../showroom2/UpdateShowroom2ResponseDataSettingsHours.ts';
import {
  UpdateShowroomRequestSettingsGroupByItem,
  UpdateShowroomRequestSettingsGroupByItemFromJSON,
  UpdateShowroomRequestSettingsGroupByItemFromJSONTyped,
  UpdateShowroomRequestSettingsGroupByItemToJSON,
} from './UpdateShowroomRequestSettingsGroupByItem.ts';
import {
  UpdateShowroomRequestSettingsSortByItem,
  UpdateShowroomRequestSettingsSortByItemFromJSON,
  UpdateShowroomRequestSettingsSortByItemFromJSONTyped,
  UpdateShowroomRequestSettingsSortByItemToJSON,
} from './UpdateShowroomRequestSettingsSortByItem.ts';

export interface UpdateShowroomRequestSettings {
  visibility: UpdateShowroomRequestSettingsVisibilityEnum;
  /**
   * False = holders only (an NFT holder gate set on the room). Setting false needs a gate configured first.
   */
  openToAll: boolean;
  groupBy: Array<UpdateShowroomRequestSettingsGroupByItem>;
  sortBy: Array<UpdateShowroomRequestSettingsSortByItem>;
  /**
   * The owner's default overlay in the 3D room (aging stock, capital held, listing status).
   */
  overlay: UpdateShowroomRequestSettingsOverlayEnum;
  /**
   * Opt-in: stand every live item of the store on its fixtures automatically. Off (the default for a new showroom)
   * = the showroom shows exactly what is pinned. Omitted on a write = unchanged.
   */
  autoIncludeInventory?: boolean;
  hours?: UpdateShowroom2ResponseDataSettingsHours | null;
}

export enum UpdateShowroomRequestSettingsVisibilityEnum {
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public'
}/**
*/
export enum UpdateShowroomRequestSettingsOverlayEnum {
  status = 'status',
  none = 'none',
  valueOption = 'value',
  aging = 'aging'
}

export function UpdateShowroomRequestSettingsFromJSON(json: any): UpdateShowroomRequestSettings {
  return UpdateShowroomRequestSettingsFromJSONTyped(json, false);
}

export function UpdateShowroomRequestSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequestSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visibility': json['visibility'],
    'openToAll': json['openToAll'],
    'groupBy': ((json['groupBy'] as Array<any>).map(UpdateShowroomRequestSettingsGroupByItemFromJSON)),
    'sortBy': ((json['sortBy'] as Array<any>).map(UpdateShowroomRequestSettingsSortByItemFromJSON)),
    'overlay': json['overlay'],
    'autoIncludeInventory': !exists(json, 'autoIncludeInventory') ? undefined : json['autoIncludeInventory'],
    'hours': !exists(json, 'hours') ? undefined : UpdateShowroom2ResponseDataSettingsHoursFromJSON(json['hours']),
  };
}

export function UpdateShowroomRequestSettingsToJSON(value?: UpdateShowroomRequestSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visibility': value.visibility,
    'openToAll': value.openToAll,
    'groupBy': ((value.groupBy as Array<any>).map(UpdateShowroomRequestSettingsGroupByItemToJSON)),
    'sortBy': ((value.sortBy as Array<any>).map(UpdateShowroomRequestSettingsSortByItemToJSON)),
    'overlay': value.overlay,
    'autoIncludeInventory': value.autoIncludeInventory,
    'hours': UpdateShowroom2ResponseDataSettingsHoursToJSON(value.hours),
  };
}

