import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetPlotQuoteResponseDataClaim,
  GetSpatialStreetPlotQuoteResponseDataClaimFromJSON,
  GetSpatialStreetPlotQuoteResponseDataClaimFromJSONTyped,
  GetSpatialStreetPlotQuoteResponseDataClaimToJSON,
} from './GetSpatialStreetPlotQuoteResponseDataClaim.ts';

export interface GetSpatialStreetPlotQuoteResponseData {
  address: string;
  label: string;
  priceCents: number;
  maintenanceWeeklyCents: number;
  includedWeeks: number;
  owned: boolean;
  vacant: boolean;
  buyable: boolean;
  enabled: boolean;
  claim?: GetSpatialStreetPlotQuoteResponseDataClaim | null;
}

export function GetSpatialStreetPlotQuoteResponseDataFromJSON(json: any): GetSpatialStreetPlotQuoteResponseData {
  return GetSpatialStreetPlotQuoteResponseDataFromJSONTyped(json, false);
}

export function GetSpatialStreetPlotQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetPlotQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'address': json['address'],
    'label': json['label'],
    'priceCents': json['priceCents'],
    'maintenanceWeeklyCents': json['maintenanceWeeklyCents'],
    'includedWeeks': json['includedWeeks'],
    'owned': json['owned'],
    'vacant': json['vacant'],
    'buyable': json['buyable'],
    'enabled': json['enabled'],
    'claim': !exists(json, 'claim') ? undefined : GetSpatialStreetPlotQuoteResponseDataClaimFromJSON(json['claim']),
  };
}

export function GetSpatialStreetPlotQuoteResponseDataToJSON(value?: GetSpatialStreetPlotQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'address': value.address,
    'label': value.label,
    'priceCents': value.priceCents,
    'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
    'includedWeeks': value.includedWeeks,
    'owned': value.owned,
    'vacant': value.vacant,
    'buyable': value.buyable,
    'enabled': value.enabled,
    'claim': GetSpatialStreetPlotQuoteResponseDataClaimToJSON(value.claim),
  };
}

