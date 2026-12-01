import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontConsignmentIntakeAcceptRequestItems {
  title: string;
  photos?: Array<string>;
}

export function CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSON(json: any): CreateStorefrontConsignmentIntakeAcceptRequestItems {
  return CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeAcceptRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'photos': !exists(json, 'photos') ? undefined : json['photos'],
  };
}

export function CreateStorefrontConsignmentIntakeAcceptRequestItemsToJSON(value?: CreateStorefrontConsignmentIntakeAcceptRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'photos': value.photos,
  };
}

