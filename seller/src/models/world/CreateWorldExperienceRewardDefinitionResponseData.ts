import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceRewardDefinitionResponseData {
  id: string;
  key: string;
  kind: CreateWorldExperienceRewardDefinitionResponseDataKindEnum;
  name: string;
  description: string;
  imageUrl?: string | null;
  cosmeticId?: string | null;
  amount?: number | null;
  perPlayerDaily: number;
  active: boolean;
  updatedAt: string;
}

export enum CreateWorldExperienceRewardDefinitionResponseDataKindEnum {
  Item = 'item',
  Cosm = 'cosm',
  Decor = 'decor',
  Cbx = 'cbx',
  Pin = 'pin',
  Emote = 'emote'
}

export function CreateWorldExperienceRewardDefinitionResponseDataFromJSON(json: any): CreateWorldExperienceRewardDefinitionResponseData {
  return CreateWorldExperienceRewardDefinitionResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardDefinitionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDefinitionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'key': json['key'],
    'kind': json['kind'],
    'name': json['name'],
    'description': json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'perPlayerDaily': json['perPlayerDaily'],
    'active': json['active'],
    'updatedAt': json['updatedAt'],
  };
}

export function CreateWorldExperienceRewardDefinitionResponseDataToJSON(value?: CreateWorldExperienceRewardDefinitionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'key': value.key,
    'kind': value.kind,
    'name': value.name,
    'description': value.description,
    'imageUrl': value.imageUrl,
    'cosmeticId': value.cosmeticId,
    'amount': value.amount,
    'perPlayerDaily': value.perPlayerDaily,
    'active': value.active,
    'updatedAt': value.updatedAt,
  };
}

