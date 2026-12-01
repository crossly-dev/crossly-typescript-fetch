import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingTagRenameResponse {
  updated: number;
  merged: boolean;
  tag: string;
}

export function CreateListingTagRenameResponseFromJSON(json: any): CreateListingTagRenameResponse {
  return CreateListingTagRenameResponseFromJSONTyped(json, false);
}

export function CreateListingTagRenameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingTagRenameResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'updated': json['updated'],
    'merged': json['merged'],
    'tag': json['tag'],
  };
}

export function CreateListingTagRenameResponseToJSON(value?: CreateListingTagRenameResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'updated': value.updated,
    'merged': value.merged,
    'tag': value.tag,
  };
}

