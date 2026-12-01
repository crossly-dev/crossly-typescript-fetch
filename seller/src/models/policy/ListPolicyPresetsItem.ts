import { exists, mapValues } from '../../runtime.ts';
export interface ListPolicyPresetsItem {
  summary: string;
  incomplete: boolean;
  listingCount: number;
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  isDefault: boolean;
  storefrontId?: string | null;
  kind: string;
  revision: number;
  hasDomesticRules: boolean;
}

export function ListPolicyPresetsItemFromJSON(json: any): ListPolicyPresetsItem {
  return ListPolicyPresetsItemFromJSONTyped(json, false);
}

export function ListPolicyPresetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPolicyPresetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': json['summary'],
    'incomplete': json['incomplete'],
    'listingCount': json['listingCount'],
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'isDefault': json['isDefault'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'kind': json['kind'],
    'revision': json['revision'],
    'hasDomesticRules': json['hasDomesticRules'],
  };
}

export function ListPolicyPresetsItemToJSON(value?: ListPolicyPresetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': value.summary,
    'incomplete': value.incomplete,
    'listingCount': value.listingCount,
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'isDefault': value.isDefault,
    'storefrontId': value.storefrontId,
    'kind': value.kind,
    'revision': value.revision,
    'hasDomesticRules': value.hasDomesticRules,
  };
}

