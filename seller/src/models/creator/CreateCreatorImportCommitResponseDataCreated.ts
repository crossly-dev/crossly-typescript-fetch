import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorImportCommitResponseDataCreated {
  ref: string;
  name: string;
  editHref: string;
}

export function CreateCreatorImportCommitResponseDataCreatedFromJSON(json: any): CreateCreatorImportCommitResponseDataCreated {
  return CreateCreatorImportCommitResponseDataCreatedFromJSONTyped(json, false);
}

export function CreateCreatorImportCommitResponseDataCreatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorImportCommitResponseDataCreated {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'name': json['name'],
    'editHref': json['editHref'],
  };
}

export function CreateCreatorImportCommitResponseDataCreatedToJSON(value?: CreateCreatorImportCommitResponseDataCreated | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'name': value.name,
    'editHref': value.editHref,
  };
}

