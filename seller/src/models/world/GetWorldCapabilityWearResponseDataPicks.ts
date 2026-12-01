import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldCapabilityWearResponseDataPicks {
  body?: string | null;
  head?: string | null;
  legs?: string | null;
  feet?: string | null;
  back?: string | null;
}

export function GetWorldCapabilityWearResponseDataPicksFromJSON(json: any): GetWorldCapabilityWearResponseDataPicks {
  return GetWorldCapabilityWearResponseDataPicksFromJSONTyped(json, false);
}

export function GetWorldCapabilityWearResponseDataPicksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityWearResponseDataPicks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': !exists(json, 'body') ? undefined : json['body'],
    'head': !exists(json, 'head') ? undefined : json['head'],
    'legs': !exists(json, 'legs') ? undefined : json['legs'],
    'feet': !exists(json, 'feet') ? undefined : json['feet'],
    'back': !exists(json, 'back') ? undefined : json['back'],
  };
}

export function GetWorldCapabilityWearResponseDataPicksToJSON(value?: GetWorldCapabilityWearResponseDataPicks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'head': value.head,
    'legs': value.legs,
    'feet': value.feet,
    'back': value.back,
  };
}

