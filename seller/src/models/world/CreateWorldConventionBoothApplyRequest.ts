import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionBoothApplyRequest {
  tierId: string;
  note?: string | null;
  categories?: Array<string>;
}

export function CreateWorldConventionBoothApplyRequestFromJSON(json: any): CreateWorldConventionBoothApplyRequest {
  return CreateWorldConventionBoothApplyRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionBoothApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothApplyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tierId': json['tierId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'categories': !exists(json, 'categories') ? undefined : json['categories'],
  };
}

export function CreateWorldConventionBoothApplyRequestToJSON(value?: CreateWorldConventionBoothApplyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tierId': value.tierId,
    'note': value.note,
    'categories': value.categories,
  };
}

