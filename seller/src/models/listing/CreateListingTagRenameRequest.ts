import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingTagRenameRequest {
  from: string;
  to: string;
}

export function CreateListingTagRenameRequestFromJSON(json: any): CreateListingTagRenameRequest {
  return CreateListingTagRenameRequestFromJSONTyped(json, false);
}

export function CreateListingTagRenameRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingTagRenameRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
  };
}

export function CreateListingTagRenameRequestToJSON(value?: CreateListingTagRenameRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
  };
}

