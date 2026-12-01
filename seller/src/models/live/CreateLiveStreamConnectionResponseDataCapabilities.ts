import { exists, mapValues } from '../../runtime.ts';
export interface CreateLiveStreamConnectionResponseDataCapabilities {
  rtmp: boolean;
  srt: boolean;
  whip: boolean;
}

export function CreateLiveStreamConnectionResponseDataCapabilitiesFromJSON(json: any): CreateLiveStreamConnectionResponseDataCapabilities {
  return CreateLiveStreamConnectionResponseDataCapabilitiesFromJSONTyped(json, false);
}

export function CreateLiveStreamConnectionResponseDataCapabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamConnectionResponseDataCapabilities {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rtmp': json['rtmp'],
    'srt': json['srt'],
    'whip': json['whip'],
  };
}

export function CreateLiveStreamConnectionResponseDataCapabilitiesToJSON(value?: CreateLiveStreamConnectionResponseDataCapabilities | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rtmp': value.rtmp,
    'srt': value.srt,
    'whip': value.whip,
  };
}

