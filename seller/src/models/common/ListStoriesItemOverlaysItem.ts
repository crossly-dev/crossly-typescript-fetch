import { exists, mapValues } from '../../runtime.ts';
export interface ListStoriesItemOverlaysItem {
  id: string;
  kind: string;
  text?: string;
  font?: ListStoriesItemOverlaysItemFontEnum;
  color?: string;
  background?: ListStoriesItemOverlaysItemBackgroundEnum;
  align?: ListStoriesItemOverlaysItemAlignEnum;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  platformListingId?: string;
  variant?: ListStoriesItemOverlaysItemVariantEnum;
  username?: string;
  url?: string;
  label?: string;
  emoji?: string;
  strokes?: Array<{ [key: string]: any; }>;
}

export enum ListStoriesItemOverlaysItemFontEnum {
  Strong = 'strong',
  Classic = 'classic',
  Modern = 'modern',
  Neon = 'neon',
  Typewriter = 'typewriter'
}/**
*/
export enum ListStoriesItemOverlaysItemBackgroundEnum {
  None = 'none',
  Solid = 'solid',
  Translucent = 'translucent'
}/**
*/
export enum ListStoriesItemOverlaysItemAlignEnum {
  Left = 'left',
  Right = 'right',
  Center = 'center'
}/**
*/
export enum ListStoriesItemOverlaysItemVariantEnum {
  Light = 'light',
  Dark = 'dark'
}

export function ListStoriesItemOverlaysItemFromJSON(json: any): ListStoriesItemOverlaysItem {
  return ListStoriesItemOverlaysItemFromJSONTyped(json, false);
}

export function ListStoriesItemOverlaysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStoriesItemOverlaysItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'text': !exists(json, 'text') ? undefined : json['text'],
    'font': !exists(json, 'font') ? undefined : json['font'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'background': !exists(json, 'background') ? undefined : json['background'],
    'align': !exists(json, 'align') ? undefined : json['align'],
    'x': !exists(json, 'x') ? undefined : json['x'],
    'y': !exists(json, 'y') ? undefined : json['y'],
    'scale': !exists(json, 'scale') ? undefined : json['scale'],
    'rotation': !exists(json, 'rotation') ? undefined : json['rotation'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'variant': !exists(json, 'variant') ? undefined : json['variant'],
    'username': !exists(json, 'username') ? undefined : json['username'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'emoji': !exists(json, 'emoji') ? undefined : json['emoji'],
    'strokes': !exists(json, 'strokes') ? undefined : json['strokes'],
  };
}

export function ListStoriesItemOverlaysItemToJSON(value?: ListStoriesItemOverlaysItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'text': value.text,
    'font': value.font,
    'color': value.color,
    'background': value.background,
    'align': value.align,
    'x': value.x,
    'y': value.y,
    'scale': value.scale,
    'rotation': value.rotation,
    'platformListingId': value.platformListingId,
    'variant': value.variant,
    'username': value.username,
    'url': value.url,
    'label': value.label,
    'emoji': value.emoji,
    'strokes': value.strokes,
  };
}

