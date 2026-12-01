import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceShowcaseResponseDataShowcase {
  id: string;
  title: string;
  price: string;
  imageUrl?: string | null;
  href: string;
}

export function GetWorldExperienceShowcaseResponseDataShowcaseFromJSON(json: any): GetWorldExperienceShowcaseResponseDataShowcase {
  return GetWorldExperienceShowcaseResponseDataShowcaseFromJSONTyped(json, false);
}

export function GetWorldExperienceShowcaseResponseDataShowcaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShowcaseResponseDataShowcase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'price': json['price'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'href': json['href'],
  };
}

export function GetWorldExperienceShowcaseResponseDataShowcaseToJSON(value?: GetWorldExperienceShowcaseResponseDataShowcase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'price': value.price,
    'imageUrl': value.imageUrl,
    'href': value.href,
  };
}

