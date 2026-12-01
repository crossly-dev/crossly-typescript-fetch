import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialPropertyLeaseEndResponseData {
  ended: boolean;
}

export function CreateSpatialPropertyLeaseEndResponseDataFromJSON(json: any): CreateSpatialPropertyLeaseEndResponseData {
  return CreateSpatialPropertyLeaseEndResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialPropertyLeaseEndResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseEndResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ended': json['ended'],
  };
}

export function CreateSpatialPropertyLeaseEndResponseDataToJSON(value?: CreateSpatialPropertyLeaseEndResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ended': value.ended,
  };
}

