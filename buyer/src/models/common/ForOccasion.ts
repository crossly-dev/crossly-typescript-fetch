import { exists, mapValues } from '../../runtime.ts';
/**
 * The brief is a gift: the card offers "send as a gift" (recipient's name and email).
 */
export interface ForOccasion {
  _for?: string | null;
  occasion?: string | null;
}

export function ForOccasionFromJSON(json: any): ForOccasion {
  return ForOccasionFromJSONTyped(json, false);
}

export function ForOccasionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ForOccasion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_for': !exists(json, 'for') ? undefined : json['for'],
    'occasion': !exists(json, 'occasion') ? undefined : json['occasion'],
  };
}

export function ForOccasionToJSON(value?: ForOccasion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'for': value._for,
    'occasion': value.occasion,
  };
}

