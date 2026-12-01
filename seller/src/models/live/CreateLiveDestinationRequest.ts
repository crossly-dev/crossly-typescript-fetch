import { exists, mapValues } from '../../runtime.ts';
export interface CreateLiveDestinationRequest {
  platform: CreateLiveDestinationRequestPlatformEnum;
  streamKey: string;
  label?: string;
  rtmpUrl?: string;
  enabled?: boolean;
}

export enum CreateLiveDestinationRequestPlatformEnum {
  Custom = 'custom',
  Facebook = 'facebook',
  Instagram = 'instagram',
  Tiktok = 'tiktok',
  Youtube = 'youtube'
}

export function CreateLiveDestinationRequestFromJSON(json: any): CreateLiveDestinationRequest {
  return CreateLiveDestinationRequestFromJSONTyped(json, false);
}

export function CreateLiveDestinationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveDestinationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'streamKey': json['streamKey'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'rtmpUrl': !exists(json, 'rtmpUrl') ? undefined : json['rtmpUrl'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function CreateLiveDestinationRequestToJSON(value?: CreateLiveDestinationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'streamKey': value.streamKey,
    'label': value.label,
    'rtmpUrl': value.rtmpUrl,
    'enabled': value.enabled,
  };
}

