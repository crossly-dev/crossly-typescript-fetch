import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerBoardRequest {
  title?: string;
  description?: string;
  isPublic?: boolean;
}

export function UpdateBuyerBoardRequestFromJSON(json: any): UpdateBuyerBoardRequest {
  return UpdateBuyerBoardRequestFromJSONTyped(json, false);
}

export function UpdateBuyerBoardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerBoardRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'isPublic': !exists(json, 'isPublic') ? undefined : json['isPublic'],
  };
}

export function UpdateBuyerBoardRequestToJSON(value?: UpdateBuyerBoardRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'isPublic': value.isPublic,
  };
}

