import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialStreetFoundingResponseDataCbx {
  open: boolean;
  reason?: string | null;
}

export function GetSpatialStreetFoundingResponseDataCbxFromJSON(json: any): GetSpatialStreetFoundingResponseDataCbx {
  return GetSpatialStreetFoundingResponseDataCbxFromJSONTyped(json, false);
}

export function GetSpatialStreetFoundingResponseDataCbxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetFoundingResponseDataCbx {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'open': json['open'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetSpatialStreetFoundingResponseDataCbxToJSON(value?: GetSpatialStreetFoundingResponseDataCbx | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'open': value.open,
    'reason': value.reason,
  };
}

