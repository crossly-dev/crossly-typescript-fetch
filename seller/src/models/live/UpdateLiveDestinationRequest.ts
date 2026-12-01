import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLiveDestinationRequest {
  label?: string;
  rtmpUrl?: string;
  streamKey?: string;
  enabled?: boolean;
}

export function UpdateLiveDestinationRequestFromJSON(json: any): UpdateLiveDestinationRequest {
  return UpdateLiveDestinationRequestFromJSONTyped(json, false);
}

export function UpdateLiveDestinationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveDestinationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': !exists(json, 'label') ? undefined : json['label'],
    'rtmpUrl': !exists(json, 'rtmpUrl') ? undefined : json['rtmpUrl'],
    'streamKey': !exists(json, 'streamKey') ? undefined : json['streamKey'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function UpdateLiveDestinationRequestToJSON(value?: UpdateLiveDestinationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'rtmpUrl': value.rtmpUrl,
    'streamKey': value.streamKey,
    'enabled': value.enabled,
  };
}

