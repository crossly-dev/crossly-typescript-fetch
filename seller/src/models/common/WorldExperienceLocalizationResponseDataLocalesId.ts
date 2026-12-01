import { exists, mapValues } from '../../runtime.ts';
export interface WorldExperienceLocalizationResponseDataLocalesId {
  /**
   * The game's name in this language; null = not translated (English shows). Never set for `en`.
   */
  name?: string | null;
  description?: string | null;
  /**
   * In-game strings: key -> text.
   */
  strings: { [key: string]: any; };
}

export function WorldExperienceLocalizationResponseDataLocalesIdFromJSON(json: any): WorldExperienceLocalizationResponseDataLocalesId {
  return WorldExperienceLocalizationResponseDataLocalesIdFromJSONTyped(json, false);
}

export function WorldExperienceLocalizationResponseDataLocalesIdFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponseDataLocalesId {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'strings': json['strings'],
  };
}

export function WorldExperienceLocalizationResponseDataLocalesIdToJSON(value?: WorldExperienceLocalizationResponseDataLocalesId | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'strings': value.strings,
  };
}

