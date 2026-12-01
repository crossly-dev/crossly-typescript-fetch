import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetFoundingResponseDataCbx,
  GetSpatialStreetFoundingResponseDataCbxFromJSON,
  GetSpatialStreetFoundingResponseDataCbxFromJSONTyped,
  GetSpatialStreetFoundingResponseDataCbxToJSON,
} from './GetSpatialStreetFoundingResponseDataCbx.ts';

export interface GetSpatialStreetFoundingResponseData {
  cbx: GetSpatialStreetFoundingResponseDataCbx;
  refusal?: string | null;
  priceCents: number;
  maintenanceWeeklyCents: number;
  includedWeeks: number;
  plots: number;
  maxPerOwner: number;
  admissions: Array<string>;
}

export function GetSpatialStreetFoundingResponseDataFromJSON(json: any): GetSpatialStreetFoundingResponseData {
  return GetSpatialStreetFoundingResponseDataFromJSONTyped(json, false);
}

export function GetSpatialStreetFoundingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetFoundingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cbx': GetSpatialStreetFoundingResponseDataCbxFromJSON(json['cbx']),
    'refusal': !exists(json, 'refusal') ? undefined : json['refusal'],
    'priceCents': json['priceCents'],
    'maintenanceWeeklyCents': json['maintenanceWeeklyCents'],
    'includedWeeks': json['includedWeeks'],
    'plots': json['plots'],
    'maxPerOwner': json['maxPerOwner'],
    'admissions': json['admissions'],
  };
}

export function GetSpatialStreetFoundingResponseDataToJSON(value?: GetSpatialStreetFoundingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cbx': GetSpatialStreetFoundingResponseDataCbxToJSON(value.cbx),
    'refusal': value.refusal,
    'priceCents': value.priceCents,
    'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
    'includedWeeks': value.includedWeeks,
    'plots': value.plots,
    'maxPerOwner': value.maxPerOwner,
    'admissions': value.admissions,
  };
}

