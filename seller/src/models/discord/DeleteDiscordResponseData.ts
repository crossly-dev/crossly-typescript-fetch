import { exists, mapValues } from '../../runtime.ts';
export interface DeleteDiscordResponseData {
  unlinked: boolean;
}

export function DeleteDiscordResponseDataFromJSON(json: any): DeleteDiscordResponseData {
  return DeleteDiscordResponseDataFromJSONTyped(json, false);
}

export function DeleteDiscordResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDiscordResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlinked': json['unlinked'],
  };
}

export function DeleteDiscordResponseDataToJSON(value?: DeleteDiscordResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unlinked': value.unlinked,
  };
}

