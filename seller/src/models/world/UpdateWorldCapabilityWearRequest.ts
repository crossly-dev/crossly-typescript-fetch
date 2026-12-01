import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldCapabilityWearRequest {
  slot: string;
  refId: string | null;
}

export function UpdateWorldCapabilityWearRequestFromJSON(json: any): UpdateWorldCapabilityWearRequest {
  return UpdateWorldCapabilityWearRequestFromJSONTyped(json, false);
}

export function UpdateWorldCapabilityWearRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldCapabilityWearRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
    'refId': json['refId'],
  };
}

export function UpdateWorldCapabilityWearRequestToJSON(value?: UpdateWorldCapabilityWearRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
    'refId': value.refId,
  };
}

