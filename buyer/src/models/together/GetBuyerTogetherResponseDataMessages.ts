import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerTogetherResponseDataMessages {
  id: string;
  name: string;
  me: boolean;
  body: string;
  createdAt: string;
}

export function GetBuyerTogetherResponseDataMessagesFromJSON(json: any): GetBuyerTogetherResponseDataMessages {
  return GetBuyerTogetherResponseDataMessagesFromJSONTyped(json, false);
}

export function GetBuyerTogetherResponseDataMessagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerTogetherResponseDataMessages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'me': json['me'],
    'body': json['body'],
    'createdAt': json['createdAt'],
  };
}

export function GetBuyerTogetherResponseDataMessagesToJSON(value?: GetBuyerTogetherResponseDataMessages | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'me': value.me,
    'body': value.body,
    'createdAt': value.createdAt,
  };
}

