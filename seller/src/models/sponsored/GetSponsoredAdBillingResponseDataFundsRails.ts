import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem,
  GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemFromJSON,
  GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemFromJSONTyped,
  GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemToJSON,
} from './GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem.ts';

export interface GetSponsoredAdBillingResponseDataFundsRails {
  setting: GetSponsoredAdBillingResponseDataFundsRailsSettingEnum;
  effective: Array<GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem>;
  cbxLive: boolean;
  showCbxNotLive: boolean;
  preference: GetSponsoredAdBillingResponseDataFundsRailsPreferenceEnum;
  canChooseRailOrder: boolean;
}

export enum GetSponsoredAdBillingResponseDataFundsRailsSettingEnum {
  Both = 'both',
  CbxOnly = 'cbx_only',
  CashOnly = 'cash_only'
}/**
*/
export enum GetSponsoredAdBillingResponseDataFundsRailsPreferenceEnum {
  CashFirst = 'cash_first',
  CbxFirst = 'cbx_first'
}

export function GetSponsoredAdBillingResponseDataFundsRailsFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsRails {
  return GetSponsoredAdBillingResponseDataFundsRailsFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataFundsRailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsRails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'setting': json['setting'],
    'effective': ((json['effective'] as Array<any>).map(GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemFromJSON)),
    'cbxLive': json['cbxLive'],
    'showCbxNotLive': json['showCbxNotLive'],
    'preference': json['preference'],
    'canChooseRailOrder': json['canChooseRailOrder'],
  };
}

export function GetSponsoredAdBillingResponseDataFundsRailsToJSON(value?: GetSponsoredAdBillingResponseDataFundsRails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'setting': value.setting,
    'effective': ((value.effective as Array<any>).map(GetSponsoredAdBillingResponseDataFundsRailsEffectiveItemToJSON)),
    'cbxLive': value.cbxLive,
    'showCbxNotLive': value.showCbxNotLive,
    'preference': value.preference,
    'canChooseRailOrder': value.canChooseRailOrder,
  };
}

