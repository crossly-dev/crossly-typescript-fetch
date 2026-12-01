import { exists, mapValues } from '../../runtime.ts';
/**
 * A YouTube / Vimeo trailer link (`url` is its canonical watch address): play `embedUrl` in a sandboxed iframe, only after a click.
 */
export interface UpdateWorldExperienceGalleryRoleItemExternal {
  embedUrl: string;
  provider: UpdateWorldExperienceGalleryRoleItemExternalProviderEnum;
  id: string;
}

export enum UpdateWorldExperienceGalleryRoleItemExternalProviderEnum {
  Youtube = 'youtube',
  Vimeo = 'vimeo'
}

export function UpdateWorldExperienceGalleryRoleItemExternalFromJSON(json: any): UpdateWorldExperienceGalleryRoleItemExternal {
  return UpdateWorldExperienceGalleryRoleItemExternalFromJSONTyped(json, false);
}

export function UpdateWorldExperienceGalleryRoleItemExternalFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryRoleItemExternal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'embedUrl': json['embedUrl'],
    'provider': json['provider'],
    'id': json['id'],
  };
}

export function UpdateWorldExperienceGalleryRoleItemExternalToJSON(value?: UpdateWorldExperienceGalleryRoleItemExternal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'embedUrl': value.embedUrl,
    'provider': value.provider,
    'id': value.id,
  };
}

