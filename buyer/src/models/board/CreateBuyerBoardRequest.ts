import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerBoardRequest {
  title: string;
  description?: string;
  isPublic?: boolean;
}

export function CreateBuyerBoardRequestFromJSON(json: any): CreateBuyerBoardRequest {
  return CreateBuyerBoardRequestFromJSONTyped(json, false);
}

export function CreateBuyerBoardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBoardRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'isPublic': !exists(json, 'isPublic') ? undefined : json['isPublic'],
  };
}

export function CreateBuyerBoardRequestToJSON(value?: CreateBuyerBoardRequest | null): any {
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

