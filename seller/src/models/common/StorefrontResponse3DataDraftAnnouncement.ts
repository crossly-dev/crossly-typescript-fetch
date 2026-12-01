import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftAnnouncement {
  enabled: boolean;
  /**
   * Rotates when more than one.
   */
  messages: Array<{ [key: string]: any; }>;
  rotateSeconds: number;
  background?: string | null;
  text?: string | null;
  dismissible: boolean;
  position: StorefrontResponse3DataDraftAnnouncementPositionEnum;
}

export enum StorefrontResponse3DataDraftAnnouncementPositionEnum {
  Top = 'top',
  BelowHeader = 'below-header'
}

export function StorefrontResponse3DataDraftAnnouncementFromJSON(json: any): StorefrontResponse3DataDraftAnnouncement {
  return StorefrontResponse3DataDraftAnnouncementFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftAnnouncementFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftAnnouncement {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'messages': json['messages'],
    'rotateSeconds': json['rotateSeconds'],
    'background': !exists(json, 'background') ? undefined : json['background'],
    'text': !exists(json, 'text') ? undefined : json['text'],
    'dismissible': json['dismissible'],
    'position': json['position'],
  };
}

export function StorefrontResponse3DataDraftAnnouncementToJSON(value?: StorefrontResponse3DataDraftAnnouncement | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'messages': value.messages,
    'rotateSeconds': value.rotateSeconds,
    'background': value.background,
    'text': value.text,
    'dismissible': value.dismissible,
    'position': value.position,
  };
}

