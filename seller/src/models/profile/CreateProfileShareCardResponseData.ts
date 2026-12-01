import { exists, mapValues } from '../../runtime.ts';
export interface CreateProfileShareCardResponseData {
  pageUrl: string;
  imageUrl: string;
  discordText: string;
  isPublic: boolean;
}

export function CreateProfileShareCardResponseDataFromJSON(json: any): CreateProfileShareCardResponseData {
  return CreateProfileShareCardResponseDataFromJSONTyped(json, false);
}

export function CreateProfileShareCardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileShareCardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pageUrl': json['pageUrl'],
    'imageUrl': json['imageUrl'],
    'discordText': json['discordText'],
    'isPublic': json['isPublic'],
  };
}

export function CreateProfileShareCardResponseDataToJSON(value?: CreateProfileShareCardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pageUrl': value.pageUrl,
    'imageUrl': value.imageUrl,
    'discordText': value.discordText,
    'isPublic': value.isPublic,
  };
}

