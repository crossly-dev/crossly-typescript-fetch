import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandDropRequest {
  name: string;
  dropAt: string;
  description?: string | null;
  coverImageUrl?: string | null;
  platformListingIds?: Array<string>;
}

export function CreateBrandDropRequestFromJSON(json: any): CreateBrandDropRequest {
  return CreateBrandDropRequestFromJSONTyped(json, false);
}

export function CreateBrandDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandDropRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'dropAt': json['dropAt'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'platformListingIds': !exists(json, 'platformListingIds') ? undefined : json['platformListingIds'],
  };
}

export function CreateBrandDropRequestToJSON(value?: CreateBrandDropRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'dropAt': value.dropAt,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'platformListingIds': value.platformListingIds,
  };
}

