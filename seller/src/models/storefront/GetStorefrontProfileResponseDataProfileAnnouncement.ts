import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontProfileResponseDataProfileAnnouncement {
  enabled: boolean;
  text: string;
}

export function GetStorefrontProfileResponseDataProfileAnnouncementFromJSON(json: any): GetStorefrontProfileResponseDataProfileAnnouncement {
  return GetStorefrontProfileResponseDataProfileAnnouncementFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseDataProfileAnnouncementFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseDataProfileAnnouncement {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'text': json['text'],
  };
}

export function GetStorefrontProfileResponseDataProfileAnnouncementToJSON(value?: GetStorefrontProfileResponseDataProfileAnnouncement | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'text': value.text,
  };
}

