import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldRailResponseEffectiveItem,
  GetWorldRailResponseEffectiveItemFromJSON,
  GetWorldRailResponseEffectiveItemFromJSONTyped,
  GetWorldRailResponseEffectiveItemToJSON,
} from './GetWorldRailResponseEffectiveItem.ts';

export interface GetWorldRailResponse {
  setting: GetWorldRailResponseSettingEnum;
  cbxLive: boolean;
  effective: Array<GetWorldRailResponseEffectiveItem>;
  /**
   * Only true when CBX is the ONLY rail and it is not live: the one case to say "CBX is not live yet".
   */
  showCbxNotLive: boolean;
}

export enum GetWorldRailResponseSettingEnum {
  Both = 'both',
  CbxOnly = 'cbx_only',
  CashOnly = 'cash_only'
}

export function GetWorldRailResponseFromJSON(json: any): GetWorldRailResponse {
  return GetWorldRailResponseFromJSONTyped(json, false);
}

export function GetWorldRailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRailResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'setting': json['setting'],
    'cbxLive': json['cbxLive'],
    'effective': ((json['effective'] as Array<any>).map(GetWorldRailResponseEffectiveItemFromJSON)),
    'showCbxNotLive': json['showCbxNotLive'],
  };
}

export function GetWorldRailResponseToJSON(value?: GetWorldRailResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'setting': value.setting,
    'cbxLive': value.cbxLive,
    'effective': ((value.effective as Array<any>).map(GetWorldRailResponseEffectiveItemToJSON)),
    'showCbxNotLive': value.showCbxNotLive,
  };
}

