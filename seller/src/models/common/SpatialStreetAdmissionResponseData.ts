import { exists, mapValues } from '../../runtime.ts';
export interface SpatialStreetAdmissionResponseData {
  withdrawn?: boolean;
  decided?: string;
  address?: string;
}

export function SpatialStreetAdmissionResponseDataFromJSON(json: any): SpatialStreetAdmissionResponseData {
  return SpatialStreetAdmissionResponseDataFromJSONTyped(json, false);
}

export function SpatialStreetAdmissionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialStreetAdmissionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'withdrawn': !exists(json, 'withdrawn') ? undefined : json['withdrawn'],
    'decided': !exists(json, 'decided') ? undefined : json['decided'],
    'address': !exists(json, 'address') ? undefined : json['address'],
  };
}

export function SpatialStreetAdmissionResponseDataToJSON(value?: SpatialStreetAdmissionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'withdrawn': value.withdrawn,
    'decided': value.decided,
    'address': value.address,
  };
}

