import { exists, mapValues } from '../../runtime.ts';
import {
  SponsoredAdResponseDataAutoTopup,
  SponsoredAdResponseDataAutoTopupFromJSON,
  SponsoredAdResponseDataAutoTopupFromJSONTyped,
  SponsoredAdResponseDataAutoTopupToJSON,
} from './SponsoredAdResponseDataAutoTopup.ts';

export interface SponsoredAdResponseData {
  adsPaused: boolean;
  accountDailyCapCents?: number | null;
  spentTodayCents: number;
  defaultBidStrategy: SponsoredAdResponseDataDefaultBidStrategyEnum;
  autoTopup: SponsoredAdResponseDataAutoTopup;
  /**
   * Whether cash is a configured rail (auto top-up is offered).
   */
  cashRail: boolean;
  railPreference: SponsoredAdResponseDataRailPreferenceEnum;
  canChooseRailOrder: boolean;
}

export enum SponsoredAdResponseDataDefaultBidStrategyEnum {
  Manual = 'manual',
  Auto = 'auto'
}/**
*/
export enum SponsoredAdResponseDataRailPreferenceEnum {
  CashFirst = 'cash_first',
  CbxFirst = 'cbx_first'
}

export function SponsoredAdResponseDataFromJSON(json: any): SponsoredAdResponseData {
  return SponsoredAdResponseDataFromJSONTyped(json, false);
}

export function SponsoredAdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'adsPaused': json['adsPaused'],
    'accountDailyCapCents': !exists(json, 'accountDailyCapCents') ? undefined : json['accountDailyCapCents'],
    'spentTodayCents': json['spentTodayCents'],
    'defaultBidStrategy': json['defaultBidStrategy'],
    'autoTopup': SponsoredAdResponseDataAutoTopupFromJSON(json['autoTopup']),
    'cashRail': json['cashRail'],
    'railPreference': json['railPreference'],
    'canChooseRailOrder': json['canChooseRailOrder'],
  };
}

export function SponsoredAdResponseDataToJSON(value?: SponsoredAdResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'adsPaused': value.adsPaused,
    'accountDailyCapCents': value.accountDailyCapCents,
    'spentTodayCents': value.spentTodayCents,
    'defaultBidStrategy': value.defaultBidStrategy,
    'autoTopup': SponsoredAdResponseDataAutoTopupToJSON(value.autoTopup),
    'cashRail': value.cashRail,
    'railPreference': value.railPreference,
    'canChooseRailOrder': value.canChooseRailOrder,
  };
}

